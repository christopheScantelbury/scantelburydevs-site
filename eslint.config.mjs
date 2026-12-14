import { defineConfig, globalIgnores } from 'eslint/config'
import coreWebVitals from 'eslint-config-next/core-web-vitals'

export default defineConfig([
  ...coreWebVitals,
  {
    // Pontos que já existiam no código quando o lint foi ligado: ficam como aviso até serem tratados.
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
      '@next/next/no-html-link-for-pages': 'warn',
    },
  },
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts']),
])
