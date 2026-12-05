import { cacheLife } from 'next/cache'
import FeeCalculator, { type Fee } from './components/FeeCalculator'

async function getFees(): Promise<Fee[]> {
  'use cache'
  cacheLife('minutes')

  const res = await fetch(`${process.env.API_URL}/fees`)

  if (!res.ok) {
    throw new Error(`API responded with ${res.status}`)
  }

  return res.json()
}

async function getYear() {
  'use cache'
  cacheLife('days')

  return new Date().getFullYear()
}

export default async function Home() {
  const [fees, year] = await Promise.all([getFees(), getYear()])

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-accent" />
            <span className="text-xl font-semibold tracking-tight">Feeline</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-success" />
            Live prices
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-6 pt-20 pb-14 text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          Stablecoin transfer fees
        </p>
        <h1 className="mt-4 text-balance font-display text-6xl uppercase leading-none md:text-8xl">
          Know your fee <span className="text-accent">before you send.</span>
        </h1>
        <p className="mt-5 text-lg text-muted">
          What it costs to move USDC between wallets on Ethereum, Base, Arbitrum, Optimism and
          Polygon, in dollars or naira.
        </p>
      </section>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-20">
        <FeeCalculator fees={fees} />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-4 px-6 py-6 text-sm text-muted">
          <span>&copy; {year} Sideshow Charles</span>
          <a
            href="https://github.com/Sideshow-Charles"
            aria-label="Sideshow Charles on GitHub"
            className="transition-colors hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  )
}