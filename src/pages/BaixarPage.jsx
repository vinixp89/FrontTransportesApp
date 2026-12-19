import { useSearchParams } from 'react-router-dom'

// Página pública (sem login) de download dos apps — é o destino dos anúncios (ex: Globo Ads), que
// não aceitam link direto da Play Store. Repassa a marcação da campanha (utm_*) pro Google Play via
// "referrer", pra o Play Console mostrar quantas instalações vieram de cada anúncio.
const PLAY = 'https://play.google.com/store/apps/details?id='

function linkPlay(pacote, params) {
  const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
    .filter((k) => params.get(k))
    .map((k) => `${k}=${encodeURIComponent(params.get(k))}`)
    .join('&')

  return `${PLAY}${pacote}${utm ? `&referrer=${encodeURIComponent(utm)}` : ''}`
}

export default function BaixarPage() {
  const [params] = useSearchParams()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-green-50 px-4 py-10 dark:bg-gray-900">
      <div className="w-full max-w-md text-center">
        <img src="/logo-full.png" alt="Vai na Boa" className="mx-auto mb-6 h-24 w-auto" />

        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Baixe o app Vai na Boa</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Corridas, entregas e mudanças com preço fixo, sem surpresa. Escolha o seu app:
        </p>

        <div className="mt-8 space-y-3">
          <a
            href={linkPlay('com.vainaboa.cliente', params)}
            className="block rounded-xl bg-green-600 px-5 py-4 text-base font-semibold text-white shadow hover:bg-green-700"
          >
            Quero pedir corridas
            <span className="block text-xs font-normal opacity-90">Baixar o app do cliente no Google Play</span>
          </a>

          <a
            href={linkPlay('com.vainaboa.motorista', params)}
            className="block rounded-xl bg-purple-600 px-5 py-4 text-base font-semibold text-white shadow hover:bg-purple-700"
          >
            Quero ser motorista parceiro
            <span className="block text-xs font-normal opacity-90">Baixar o app do motorista no Google Play</span>
          </a>
        </div>

        <p className="mt-6 text-xs text-gray-500 dark:text-gray-500">
          Disponível para Android. Versão para iPhone em breve.
        </p>
      </div>
    </div>
  )
}
