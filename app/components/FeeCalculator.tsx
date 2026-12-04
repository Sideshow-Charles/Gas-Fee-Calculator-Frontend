'use client'

import { useState } from 'react'

export type Fee = {
  network: string
  fee: number
  token: string
  usd: number
  ngn: number
}

type DisplayCurrency = 'USD' | 'NGN'

const money = {
  USD: new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 4,
  }),
  NGN: new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }),
}

const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  maximumSignificantDigits: 2,
})

export default function FeeCalculator({ fees }: { fees: Fee[] }) {
  const [amount, setAmount] = useState('100') // always USDC
  const [display, setDisplay] = useState<DisplayCurrency>('USD')

  const value = Number(amount.replace(/,/g, ''))
  const hasAmount = Number.isFinite(value) && value > 0
  const key = display === 'USD' ? 'usd' : 'ngn'
  const format = money[display]

  const sorted = [...fees].sort((a, b) => a.usd - b.usd)
  const cheapest = sorted[0]
  const priciest = sorted[sorted.length - 1]
  const savings = priciest[key] - cheapest[key]

  function share(item: Fee) {
    return hasAmount ? percent.format(item.usd / value) : '—'
  }

  return (
    <div className="grid gap-6 md:grid-cols-5">
      {/* Left: amount + cheapest */}
      <div className="flex flex-col rounded-2xl border border-line bg-surface p-6 md:col-span-2">
        <label
          htmlFor="amount"
          className="text-xs font-medium uppercase tracking-widest text-muted"
        >
          You send
        </label>
        <div className="mt-3 flex items-baseline gap-3 border-b border-line pb-2 focus-within:border-accent">
          <input
            id="amount"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^\d.,]/g, ''))}
            className="w-full min-w-0 bg-transparent text-3xl font-medium tabular-nums outline-none"
          />
          <span className="shrink-0 text-sm font-medium text-muted">USDC</span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-widest text-muted">
            Show fees in
          </span>
          <div className="flex rounded-lg border border-line p-0.5 text-sm">
            {(['USD', 'NGN'] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={display === c}
                onClick={() => setDisplay(c)}
                className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                  display === c ? 'bg-ink text-surface' : 'text-muted hover:text-ink'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-8 text-xs font-medium uppercase tracking-widest text-muted">
          Cheapest right now
        </p>
        <p className="mt-3 font-display text-4xl uppercase">{cheapest.network}</p>
        <p className="mt-2 text-5xl font-medium tracking-tight tabular-nums">
          {format.format(cheapest[key])}
        </p>
        <p className="mt-2 text-sm text-muted tabular-nums">
          {share(cheapest)} of your transfer · paid in {cheapest.token}
        </p>

        <div className="mt-8 rounded-xl bg-accent-soft p-4 md:mt-auto">
          <p className="text-sm">
            Save <span className="font-semibold tabular-nums">{format.format(savings)}</span> per
            transfer by sending on {cheapest.network} instead of {priciest.network}.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-6 md:col-span-3">
        <div className="flex items-baseline justify-between">
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            Network comparison
          </p>
          <p className="text-xs text-muted">Fee · share of amount</p>
        </div>

        <ul className="mt-4 divide-y divide-line">
          {sorted.map((item, i) => (
            <li key={item.network} className="py-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-medium">{item.network}</span>
                  {i === 0 && (
                    <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
                      Cheapest
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <p className="font-medium tabular-nums">{format.format(item[key])}</p>
                  <p className="text-xs text-muted tabular-nums">{share(item)}</p>
                </div>
              </div>

              <div className="mt-3 h-1.5 w-full rounded-full bg-bg">
                <div
                  className={`h-1.5 rounded-full ${i === 0 ? 'bg-accent' : 'bg-line'}`}
                  style={{ width: `${Math.max((item.usd / priciest.usd) * 100, 2)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 space-y-1 text-xs text-muted">
          <p>
            <span className="font-medium text-ink">Network fees are flat:</span> they
            don&apos;t change with the amount you send. Change the amount to see what share of
            your transfer goes to fees.
          </p>
          <p>
            Fees are paid in each network&apos;s gas token and shown here in your chosen
            currency. Estimates assume a standard USDC transfer (65,000 gas); Base excludes its
            small Ethereum data cost. Prices refresh every 60 seconds.
          </p>
        </div>
      </div>
    </div>
  )
}