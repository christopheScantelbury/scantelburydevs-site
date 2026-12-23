# Status

- [x] Next.js 16.4.6 e React 19, `npm audit` sem alertas
- [x] Teste de fumaça (`npm test`) e configuração de lint
- [ ] QA retestar e Revisor/Validador aprovarem o PR
- [ ] Tratar os avisos de lint (`set-state-in-effect`, `<a>` para `/blog/`, `<img>`)

**Próximo passo:** revisão do PR e conferência do preview.

## Última sessão

- 14/12/2026: Next 14.2.5 (alerta crítico) atualizado para 16.4.6; `params` do blog ajustado.
  Não verificado: chat/secretária (Anthropic), envio de lead (Resend/Sheets), WhatsApp, pixels e produção.
- 15/12/2026: `/migracao-sistemas-legados/` voltou a declarar a imagem de compartilhamento (o Next 16 não a herda
  quando a página define `openGraph`/`twitter` próprios); coberto no teste de fumaça.
  Já faltava na main e segue pendente: `/sistema-sob-medida/` sem `og:image` e `twitter:image`; artigos do blog sem `og:image`.
- 15/12/2026: página nova `/para-agencias/` (programação para agências), no sitemap e no teste de fumaça. Fora do menu
  e do rodapé de propósito: o acesso é pelo link das mensagens.
- 22/12/2026: página nova `/terminar-sistema-feito-com-ia/`, destino da campanha do Google (plano no ia-pessoal), no sitemap,
  no rodapé e no teste de fumaça. O lead do formulário leva os parâmetros do anúncio (`campaign`) no e-mail, e `/api/lead`
  passou a responder 502 quando o Resend recusa o envio. Falta: preço da análise e IDs do Google Ads.
- 22/12/2026: home preparada para o anúncio de "api nfse" (anúncios no ia-pessoal). O exemplo de chamada foi corrigido (a API recusava
  por falta de `competencia`) e roda no sandbox; entraram preço, cidades e certificado; saiu a AWS. Clique no WhatsApp virou `contact`:
  `generate_lead` agora é só formulário, então a contagem no GA4 cai em relação ao período anterior. Falta: IDs do Google Ads.
