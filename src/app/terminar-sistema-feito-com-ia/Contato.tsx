'use client'

import { useState } from 'react'
import { Button, Input, Select, Textarea } from '@/components/ui'
import { trackContact, trackLead } from '@/lib/analytics'
import { WHATSAPP } from './contatos'

const PARAMETROS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid']

/** De qual anúncio veio a visita, lido da URL de entrada. Vazio quando não veio de campanha. */
function campanhaDaUrl() {
  const url = new URLSearchParams(window.location.search)
  return PARAMETROS.filter(p => url.get(p)).map(p => `${p}=${url.get(p)}`).join(' ')
}

export function BotaoWhatsApp({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={className} onClick={() => trackContact('whatsapp')}>
      {children}
    </a>
  )
}

const ROTULO = 'block text-sm text-steel-light mb-1.5'
const LINK = 'text-cyan underline underline-offset-4 hover:text-offwhite'

export function Formulario() {
  const [estado, setEstado] = useState<'pronto' | 'enviando' | 'enviado' | 'erro'>('pronto')

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const dados = new FormData(e.currentTarget)
    const campo = (nome: string) => String(dados.get(nome) || '')
    setEstado('enviando')
    try {
      const res = await fetch('/api/lead/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: campo('name'),
          email: campo('email'),
          type: 'Terminar sistema feito com IA',
          message: `Ferramenta: ${campo('tool')}\n\n${campo('message')}`,
          source: 'lp-terminar-sistema-ia',
          campaign: campanhaDaUrl(),
        }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      trackLead({ source: 'form', projectType: 'Terminar sistema feito com IA', lang: 'pt' })
      setEstado('enviado')
    } catch {
      setEstado('erro')
    }
  }

  if (estado === 'enviado') {
    return (
      <div role="status" className="py-8">
        <p className="font-display font-bold text-lg text-cyan mb-2">Recebi sua mensagem</p>
        <p className="text-steel-light text-sm leading-relaxed">
          Respondo por e-mail em até 24 horas. Se preferir adiantar,{' '}
          <BotaoWhatsApp className={LINK}>me chame no WhatsApp</BotaoWhatsApp>.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={enviar} className="space-y-4">
      <div>
        <label htmlFor="name" className={ROTULO}>Seu nome</label>
        <Input id="name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      <div>
        <label htmlFor="email" className={ROTULO}>Seu e-mail</label>
        <Input id="email" name="email" type="email" autoComplete="email" required maxLength={160} />
      </div>
      <div>
        <label htmlFor="tool" className={ROTULO}>Onde o sistema foi feito</label>
        <Select id="tool" name="tool" defaultValue="Não informado">
          <option value="Não informado">Escolha, se souber</option>
          {['Lovable', 'Bolt', 'Replit', 'v0', 'Cursor', 'Claude', 'ChatGPT', 'Outra ferramenta'].map(f => (
            <option key={f} value={f}>{f}</option>
          ))}
        </Select>
      </div>
      <div>
        <label htmlFor="message" className={ROTULO}>O que ele faz e onde parou</label>
        <Textarea id="message" name="message" required maxLength={3500} aria-describedby="aviso-senha" />
        <p id="aviso-senha" className="text-steel text-xs mt-1.5">Não mande senhas nem chaves de acesso por aqui.</p>
      </div>
      <Button type="submit" className="w-full" disabled={estado === 'enviando'}>
        {estado === 'enviando' ? 'Enviando...' : 'Enviar para o Christophe'}
      </Button>
      {estado === 'erro' && (
        <p role="alert" className="text-offwhite text-sm leading-relaxed">
          Não consegui receber sua mensagem. Tente de novo ou{' '}
          <BotaoWhatsApp className={LINK}>me chame no WhatsApp</BotaoWhatsApp>.
        </p>
      )}
    </form>
  )
}
