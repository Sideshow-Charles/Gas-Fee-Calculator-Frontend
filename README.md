# Feeline

**Know your fee before you send.** A live comparison of what it costs to send USDC between wallets on Ethereum, Base, Arbitrum, Optimism and Polygon, in dollars or naira.

**Live:** https://feeline.charlesonuoha.xyz
**API:** https://api.feeline.charlesonuoha.xyz/fees

## What it shows

- The cheapest network right now, and how much you'd save against the most expensive one.
- The fee on every network, sorted cheapest first.
- What share of your transfer goes to fees. Network fees are flat, so type a different amount and watch the share change while the fee stays the same.
- A recipient toggle: sending to a wallet that has never held USDC costs about 40% more.
- Fees in USD or NGN.

What you send is always USDC. The currency toggle only changes how fees are displayed: you can't send naira on-chain, but most people here think in it.

## How it's built

- **Next.js 16 (App Router).** The page is a Server Component: it fetches from the API on the server, so the API URL never reaches the browser.
- **Cache Components.** The fetch is wrapped in `'use cache'` with `cacheLife('minutes')`, matching the API's 60-second price cache.
- **Server/client split.** Data is fetched on the server and passed to one Client Component (`FeeCalculator`) that handles the amount input and the toggles.
- **Tailwind v4 design tokens** defined in CSS (`@theme`), so components use names like `bg-surface` and `text-accent` instead of hex codes.
- **Type:** Anton for display, Space Grotesk for UI, with tabular figures so numbers line up.

## Known limitations

- Fees refresh every minute but the page doesn't update itself; reload to see new numbers.
- USDC only, five EVM networks. See the [API README](#) for how fees are measured and what's next.

## Run locally

Requires Node 22.

```bash
npm install
```

Create `.env.local`:

```
API_URL=https://api.feeline.charlesonuoha.xyz
```

Then:

```bash
npm run dev
```

## Stack

Next.js 16, React, TypeScript, Tailwind CSS v4, deployed on Vercel.

---

Built by [Charles Onuoha](https://charlesonuoha.xyz)
