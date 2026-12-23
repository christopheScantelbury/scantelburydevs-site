// Teste de fumaça: sobe o build de produção e confere as rotas públicas.
// Rode `npm run build` antes. Nenhuma chave de serviço externo é usada.
import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import http from 'node:http'
import matter from 'gray-matter'

const PORTA = 3918
const BASE = `http://localhost:${PORTA}`
let servidor

before(async () => {
  const env = { ...process.env, WHATSAPP_VERIFY_TOKEN: 'teste' }
  // Vazias (e não ausentes) para o Next não preenchê-las a partir de um .env local.
  for (const nome of ['ANTHROPIC_API_KEY', 'RESEND_API_KEY', 'WHATSAPP_TOKEN', 'SUPABASE_URL', 'GOOGLE_SA_EMAIL']) env[nome] = ''
  servidor = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(PORTA)], { env, stdio: 'ignore' })
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(`${BASE}/robots.txt`)
      return
    } catch {
      await new Promise(r => setTimeout(r, 500))
    }
  }
  throw new Error('o servidor não subiu')
})

after(() => servidor?.kill())

for (const rota of ['/', '/blog/', '/cases/', '/sistema-sob-medida/', '/migracao-sistemas-legados/', '/para-agencias/', '/terminar-sistema-feito-com-ia/', '/sitemap.xml', '/robots.txt', '/manifest.webmanifest']) {
  test(`GET ${rota} responde 200`, async () => {
    assert.equal((await fetch(BASE + rota)).status, 200)
  })
}

for (const arquivo of readdirSync('src/content/posts').filter(f => f.endsWith('.md'))) {
  const slug = arquivo.replace(/\.md$/, '')
  test(`o artigo ${slug} abre com o próprio título`, async () => {
    const { data } = matter(readFileSync(`src/content/posts/${arquivo}`, 'utf8'))
    const res = await fetch(`${BASE}/blog/${slug}/`)
    assert.equal(res.status, 200)
    assert.ok((await res.text()).includes(`<title>${data.title}`), 'título do artigo ausente')
  })
}

// Já saiu na home um exemplo que a API recusava com 422 por falta de `competencia`.
test('o exemplo de chamada da home tem os campos que a API exige', async () => {
  const html = (await (await fetch(BASE)).text()).replaceAll('&quot;', '"').replaceAll('&#x27;', "'")
  const corpo = JSON.parse(html.match(/-d '(\{[\s\S]+?\})'<\/pre>/)[1])
  assert.ok(corpo.competencia && corpo.tomador.documento && corpo.servico.discriminacao && corpo.servico.valor)
})

test('artigo inexistente responde 404', async () => {
  assert.equal((await fetch(`${BASE}/blog/nao-existe/`)).status, 404)
})

for (const rota of ['/opengraph-image', '/twitter-image']) {
  test(`${rota} gera um PNG`, async () => {
    const res = await fetch(BASE + rota)
    assert.equal(res.status, 200)
    assert.equal(res.headers.get('content-type'), 'image/png')
    assert.ok((await res.arrayBuffer()).byteLength > 1000)
  })
}

// O layout desta página tem openGraph e twitter próprios: sem `images` ali, o Next 16 não herda a imagem da raiz.
for (const [tag, atributo] of [['og:image', 'property'], ['twitter:image', 'name']]) {
  test(`/migracao-sistemas-legados/ declara ${tag} e a imagem abre`, async () => {
    const html = await (await fetch(`${BASE}/migracao-sistemas-legados/`)).text()
    const urls = [...html.matchAll(new RegExp(`<meta ${atributo}="${tag}" content="([^"]+)"`, 'g'))].map(m => m[1])
    assert.equal(urls.length, 1, `esperada uma ${tag}, encontradas ${urls.length}`)
    // A URL aponta para o domínio de produção; o caminho é conferido no build local.
    const { pathname, search } = new URL(urls[0].replaceAll('&amp;', '&'))
    const res = await fetch(BASE + pathname + search)
    assert.equal(res.status, 200)
    assert.equal(res.headers.get('content-type'), 'image/png')
  })
}

test('webhook do WhatsApp confere o token de verificação', async () => {
  const url = token => `${BASE}/api/whatsapp/?hub.mode=subscribe&hub.verify_token=${token}&hub.challenge=abc`
  const certo = await fetch(url('teste'))
  assert.equal(certo.status, 200)
  assert.equal(await certo.text(), 'abc')
  assert.equal((await fetch(url('errado'))).status, 403)
})

test('lead: payload inválido é recusado e, sem Resend, não notifica', async () => {
  const enviar = body => fetch(`${BASE}/api/lead/`, { method: 'POST', headers: { 'content-type': 'application/json' }, body })
  assert.equal((await enviar('{')).status, 400)
  const ok = await enviar(JSON.stringify({ name: 'Teste' }))
  assert.deepEqual(await ok.json(), { ok: true, notified: false })
})

test('domínio sem www redireciona para www', async () => {
  const res = await new Promise((resolve, reject) => {
    http.get({ port: PORTA, path: '/cases/', headers: { host: 'scantelburydevs.com.br' } }, resolve).on('error', reject)
  })
  res.resume()
  assert.equal(res.statusCode, 308)
  assert.match(res.headers.location, /^https:\/\/www\.scantelburydevs\.com\.br\/cases\/?$/)
})
