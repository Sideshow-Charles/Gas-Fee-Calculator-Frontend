type Fee = {
  network: string
  fee: number
  token: string
  usd: number
  ngn: number
}

async function getFees(): Promise<Fee[]> {
  const res = await fetch(`${process.env.API_URL}/fees`, {
    next: { revalidate: 60 },
  })

  if (!res.ok) {
    throw new Error(`API responded with ${res.status}`)
  }

  return res.json()
}

export default async function Home() {
  const fees = await getFees()

  return (
    <main className="p-8">
      <h1 className="text-4xl font-semibold">Feeline</h1>
      <p className="font-mono text-accent">₦0.85</p>
      <pre>{JSON.stringify(fees, null, 2)}</pre>
    </main>
  )
}