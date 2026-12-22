import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { BotaoWhatsApp, Formulario } from './Contato'
import { WHATSAPP } from './contatos'

const PATH = '/terminar-sistema-feito-com-ia'
const TITULO = 'Termino seu sistema feito com IA'
const DESCRICAO =
  'Fez um sistema no Lovable, Bolt, Cursor ou outra IA e travou? Eu analiso o código, digo o que falta, termino com preço fechado e coloco no ar.'

// Com `openGraph`/`twitter` próprios, o Next 16 não herda a imagem da raiz: ela precisa ser declarada aqui.
export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: PATH },
  openGraph: { title: TITULO, description: DESCRICAO, url: PATH, images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRICAO, images: ['/twitter-image'] },
}

const TRAVAS = [
  { titulo: 'Só abre no seu computador', texto: 'Falta domínio, hospedagem, banco de dados de verdade e um jeito de publicar cada mudança.' },
  { titulo: 'Conserta uma coisa e quebra outra', texto: 'Você pede um ajuste para a IA e uma tela que já funcionava para de funcionar.' },
  { titulo: 'O pagamento não fechou', texto: 'A cobrança passa no teste, mas ninguém garantiu o que acontece quando o cartão falha ou o cliente cancela.' },
  { titulo: 'Você não sabe se é seguro', texto: 'Um cliente pode ver os dados do outro? As chaves estão expostas? Isso não aparece olhando a tela.' },
]

const ETAPAS = [
  { titulo: 'Conversa, sem custo', texto: 'Você me mostra o sistema e conta onde parou. Se não for caso para mim, eu digo ali mesmo.' },
  { titulo: 'Análise paga', texto: 'O valor é combinado antes. Leio o código, testo o sistema e entrego um relatório por escrito, que é seu mesmo se você parar por aí.' },
  { titulo: 'Finalização', texto: 'Escopo, prazo e preço fechados, com base no relatório. No fim, o sistema está no ar e o código fica com você.' },
  { titulo: 'Manutenção, se você quiser', texto: 'Um valor mensal para correções, suporte e novas funções. É combinado à parte.' },
]

const RELATORIO = [
  'O que já funciona e pode ficar como está',
  'Falhas de login, permissão e exposição de dados',
  'Se o banco de dados e os pagamentos aguentam clientes reais',
  'O que falta para publicar, em ordem de prioridade',
  'Prazo e preço fechado para terminar',
]

const CASES = [
  { nome: 'NotaFácil', texto: 'Plataforma e API de NFS-e Nacional, com conexão direta à Receita Federal.', href: 'https://www.emitirnotafacil.com.br' },
  { nome: 'Agenda Inteligente', texto: 'Agendamento online com fila de espera e confirmação por WhatsApp.' },
  { nome: 'Reino do Garcia', texto: 'Aplicativo de bairro com vitrine do comércio e programa de fidelidade. Piloto em 2026.', href: 'https://reinogarcia.com.br/' },
]

const PERGUNTAS = [
  { q: 'Vai ser preciso refazer tudo?', a: 'Só dá para responder depois de ler o código. Se uma parte precisar ser refeita, o relatório diz qual e por quê, antes de você contratar a finalização.' },
  { q: 'Quanto custa?', a: 'A primeira conversa não custa nada. A análise tem um valor fechado, combinado antes de começar. O preço para terminar sai no relatório, porque depende do que já está pronto.' },
  { q: 'Preciso saber programar para falar com você?', a: 'Não. Basta mostrar o sistema e explicar o que ele deveria fazer.' },
  { q: 'Como você acessa o meu código?', a: 'Você me convida para o projeto ou para o repositório e pode tirar o acesso quando quiser. Não precisa me passar a sua senha.' },
  { q: 'Atende quem mora fora do Brasil?', a: 'Sim. O trabalho é todo à distância, em português, com horário combinado para o seu fuso.' },
]

const FAQ_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PERGUNTAS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

const BOTAO =
  'inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg font-mono text-[13px] font-medium tracking-[0.06em] no-underline transition-all duration-200 hover:-translate-y-px'
const SUBTITULO = 'font-display font-bold text-2xl mb-6'

export default function TerminarSistemaFeitoComIaPage() {
  return (
    <main className="bg-navy min-h-screen text-offwhite">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }} />
      <SiteHeader variant="minimal" cta={{ href: WHATSAPP, label: 'WhatsApp', external: true }} />

      <section className="max-w-4xl mx-auto px-6 pt-16 pb-16">
        <h1 className="section-title">
          Fez o sistema com IA e travou?<br />
          <span className="text-cyan">Eu termino e coloco no ar.</span>
        </h1>
        <p className="text-steel-light text-base max-w-xl leading-relaxed mb-8">
          Sou o Christophe, desenvolvedor em Blumenau, com mais de 11 anos de engenharia de software. Leio o que o Lovable,
          o Bolt, o Cursor ou outra IA escreveu, digo o que falta e passo um preço fechado para terminar.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#contato" className={`${BOTAO} bg-cyan text-navy hover:opacity-90`}>Contar onde parou</a>
          <BotaoWhatsApp className={`${BOTAO} border border-cyan/40 text-cyan hover:border-offwhite hover:text-offwhite`}>
            Conversar no WhatsApp
          </BotaoWhatsApp>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className={SUBTITULO}>Parou em algum destes pontos?</h2>
        <ul className="grid sm:grid-cols-2 gap-4">
          {TRAVAS.map(i => (
            <li key={i.titulo} className="border border-white/[0.08] rounded-2xl p-6 bg-navy-card">
              <h3 className="font-display font-bold text-base text-offwhite mb-2">{i.titulo}</h3>
              <p className="text-steel-light text-sm leading-relaxed">{i.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className={SUBTITULO}>Como funciona</h2>
        <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {ETAPAS.map((e, i) => (
            <li key={e.titulo} className="py-5 grid sm:grid-cols-[280px_1fr] gap-x-8 gap-y-1">
              <h3 className="font-display font-bold text-base text-offwhite">
                <span className="text-cyan mr-3">{i + 1}</span>{e.titulo}
              </h3>
              <p className="text-steel-light text-sm leading-relaxed">{e.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className={SUBTITULO}>O que vem no relatório</h2>
        <ul className="space-y-3">
          {RELATORIO.map(r => (
            <li key={r} className="flex gap-3 text-steel-light text-base leading-relaxed">
              <span aria-hidden="true" className="text-cyan">✓</span>{r}
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className={SUBTITULO}>O que eu já coloquei no ar</h2>
        <ul className="space-y-4">
          {CASES.map(c => (
            <li key={c.nome} className="text-steel-light text-sm leading-relaxed">
              {c.href ? (
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-cyan font-bold hover:text-offwhite">{c.nome} ↗</a>
              ) : (
                <strong className="text-offwhite">{c.nome}</strong>
              )}
              {' · '}{c.texto}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link href="/cases" className="text-cyan hover:text-offwhite">Ver os trabalhos em detalhe →</Link>
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-20">
        <h2 className={SUBTITULO}>Perguntas comuns</h2>
        <dl className="space-y-6">
          {PERGUNTAS.map(p => (
            <div key={p.q}>
              <dt className="font-display font-bold text-base text-offwhite mb-1.5">{p.q}</dt>
              <dd className="text-steel-light text-sm leading-relaxed max-w-2xl">{p.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contato" className="bg-navy-card border-t border-white/[0.06] py-16 scroll-mt-16">
        <div className="max-w-4xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="section-title">Me conta onde parou</h2>
            <p className="text-steel-light text-base leading-relaxed">
              Eu leio a mensagem e respondo se dá para ajudar e qual é o próximo passo. A resposta chega em até 24 horas.
            </p>
          </div>
          <Formulario />
        </div>
      </section>

      <SiteFooter variant="minimal" />
    </main>
  )
}
