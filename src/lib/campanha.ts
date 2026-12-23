const PARAMETROS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid']

/** Parâmetros de anúncio presentes na URL de entrada. Vazio quando a visita não veio de campanha. */
export function parametrosDaCampanha() {
  const url = new URLSearchParams(window.location.search)
  return new URLSearchParams(PARAMETROS.flatMap(p => (url.get(p) ? [[p, url.get(p)!]] : [])))
}

/** Os mesmos parâmetros em texto, para o e-mail do lead. */
export function campanhaDaUrl() {
  return [...parametrosDaCampanha()].map(([p, valor]) => `${p}=${valor}`).join(' ')
}
