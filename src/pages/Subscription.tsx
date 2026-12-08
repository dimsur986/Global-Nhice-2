const plans = [
  { name: 'Free', price: '$0', desc: 'Perfect for beginners' },
  { name: 'Starter', price: '$9/mo', desc: 'For individual creators' },
  { name: 'Pro', price: '$19/mo', desc: 'For active creators', popular: true },
  { name: 'Agency', price: '$49/mo', desc: 'For teams & agencies' }
]

export default function Subscription() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Subscription Plans</h1>
      <p className="text-slate-500">Choose the plan that fits your needs</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative rounded-xl border p-4 ${
              p.popular ? 'border-brand-500 ring-1 ring-brand-500' : 'border-slate-200 dark:border-slate-800'
            } bg-white dark:bg-slate-800`}
          >
            {p.popular && (
              <span className="absolute -top-2 right-3 rounded bg-brand-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                Most Popular
              </span>
            )}
            <h3 className="font-semibold">{p.name}</h3>
            <p className="mt-1 text-2xl font-bold">{p.price}</p>
            <p className="mt-1 text-xs text-slate-500">{p.desc}</p>
            <button className="mt-4 w-full rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white">
              Get Started
            </button>
            <p className="mt-2 text-[10px] text-slate-400">
              Pembayaran sungguhan membutuhkan integrasi payment gateway (belum termasuk di scaffold ini).
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
