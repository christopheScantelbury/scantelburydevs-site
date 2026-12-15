import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'

const TITULO = 'Desenvolvedor para agências'
const DESCRICAO =
  'A agência cuida do cliente e do design; a ScantelburyDevs programa. Sites, integrações, automações e sistemas sob medida, com o nome da sua agência na entrega.'

// Com `openGraph`/`twitter` próprios, o Next 16 não herda a imagem da raiz: ela precisa ser declarada aqui.
export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: '/para-agencias' },
  openGraph: { title: TITULO, description: DESCRICAO, url: '/para-agencias', images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRICAO, images: ['/twitter-image'] },
}

const WHATSAPP =
  'https://wa.me/5547997352380?text=' + encodeURIComponent('Olá! Sou de uma agência e quero conversar sobre desenvolvimento.')
const EMAIL = 'mailto:contato@scantelburydevs.com.br?subject=' + encodeURIComponent('Parceria com agência')

const SERVICOS = [
  { titulo: 'Sites e landing pages', texto: 'O layout de vocês vira página no ar: rápida, responsiva e com SEO técnico.' },
  { titulo: 'Integrações', texto: 'Formulário, CRM, ERP, pagamento, nota fiscal e WhatsApp conversando entre si.' },
  { titulo: 'Automações e IA', texto: 'Atendimento, relatórios e tarefas repetitivas, com modelos da OpenAI e da Anthropic.' },
  { titulo: 'Sistemas sob medida', texto: 'Quando o cliente pede portal, painel ou aplicativo, e o construtor de sites não resolve.' },
]

const COMBINADOS = [
  { titulo: 'O cliente é de vocês', texto: 'A entrega sai com o nome da agência. Só falo com o cliente se vocês pedirem.' },
  { titulo: 'Preço fechado antes', texto: 'Escopo, prazo e valor por escrito antes de começar, para vocês montarem a proposta com margem.' },
  { titulo: 'O código fica com vocês', texto: 'Repositório e acessos entregues no fim do projeto, sem dependência de mim.' },
]

const CASES = [
  { nome: 'NotaFácil', texto: 'Plataforma e API de NFS-e Nacional, com conexão direta à Receita Federal.', href: 'https://www.emitirnotafacil.com.br' },
  { nome: 'Agenda Inteligente', texto: 'Agendamento online com fila de espera e confirmação por WhatsApp.' },
  { nome: 'Reino do Garcia', texto: 'Aplicativo de bairro com vitrine do comércio e programa de fidelidade. Piloto em 2026.', href: 'https://reinogarcia.com.br/' },
]

const BOTAO =
  'inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg font-mono text-[13px] font-medium tracking-[0.06em] no-underline transition-all duration-200 hover:-translate-y-px'

function Cartoes({ itens }: { itens: { titulo: string; texto: string }[] }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-4">
      {itens.map(i => (
        <li key={i.titulo} className="border border-white/[0.08] rounded-2xl p-6 bg-navy-card">
          <h3 className="font-display font-bold text-base text-offwhite mb-2">{i.titulo}</h3>
          <p className="text-steel-light text-sm leading-relaxed">{i.texto}</p>
        </li>
      ))}
    </ul>
  )
}

function Contatos() {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`${BOTAO} bg-cyan text-navy hover:opacity-90`}>
        Conversar no WhatsApp
      </a>
      <a href={EMAIL} className={`${BOTAO} border border-cyan/40 text-cyan hover:border-offwhite hover:text-offwhite`}>
        Mandar um e-mail
      </a>
    </div>
  )
}

export default function ParaAgenciasPage() {
  return (
    <main className="bg-navy min-h-screen text-offwhite">
      <SiteHeader cta={{ href: WHATSAPP, label: 'Conversar', external: true }} />

      <section className="max-w-4xl mx-auto px-6 pt-16 pb-14">
        <p className="label-tag">Para agências</p>
        <h1 className="section-title">
          Vocês criam e vendem.<br />
          <span className="text-cyan">Eu programo.</span>
        </h1>
        <p className="text-steel-light text-base max-w-xl leading-relaxed mb-8">
          Sou o Christophe, desenvolvedor em Blumenau, com mais de 11 anos de engenharia de software. Entro quando a agência
          está sem programador, com a fila cheia ou com um pedido que o WordPress não resolve.
        </p>
        <Contatos />
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="font-display font-bold text-2xl mb-6">O que dá para passar para mim</h2>
        <Cartoes itens={SERVICOS} />
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="font-display font-bold text-2xl mb-6">Como a gente combina</h2>
        <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {COMBINADOS.map(c => (
            <li key={c.titulo} className="py-5 grid sm:grid-cols-[240px_1fr] gap-x-8 gap-y-1">
              <h3 className="font-display font-bold text-base text-offwhite">{c.titulo}</h3>
              <p className="text-steel-light text-sm leading-relaxed">{c.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-20">
        <h2 className="font-display font-bold text-2xl mb-6">O que eu já construí</h2>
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

      <section className="bg-navy-card border-t border-white/[0.06] py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="section-title">Tem um projeto parado?</h2>
          <p className="text-steel-light text-base mb-8 leading-relaxed max-w-xl">
            Mande o que o cliente pediu. Eu respondo se dá para fazer, em quanto tempo e por quanto.
          </p>
          <Contatos />
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
