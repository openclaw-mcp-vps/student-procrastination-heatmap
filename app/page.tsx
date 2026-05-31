export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Education Tech
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          See exactly when you{' '}
          <span className="text-[#58a6ff]">actually</span> do homework
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          ProcrastiMap turns your assignment deadlines and submission times into a visual heatmap — exposing procrastination patterns and revealing your true peak study hours.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $9/mo
        </a>
        {/* Mock heatmap visual */}
        <div className="mt-14 grid grid-cols-7 gap-1 max-w-sm mx-auto" aria-label="Sample heatmap">
          {Array.from({ length: 35 }).map((_, i) => {
            const intensity = [0, 1, 2, 3, 4][Math.floor(Math.abs(Math.sin(i * 7.3)) * 5)]
            const colors = [
              'bg-[#161b22]',
              'bg-[#0e4429]',
              'bg-[#006d32]',
              'bg-[#26a641]',
              'bg-[#39d353]'
            ]
            return (
              <div
                key={i}
                className={`${colors[intensity]} rounded-sm aspect-square`}
                title={`Day ${i + 1}`}
              />
            )
          })}
        </div>
        <p className="text-xs text-[#484f58] mt-3">Sample 5-week submission heatmap</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$9</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Interactive weekly & monthly heatmaps',
              'Deadline vs. submission gap analysis',
              'Peak productivity time insights',
              'Shareable reports for advisors',
              'Unlimited assignment tracking'
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#39d353] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does ProcrastiMap track my assignments?',
              a: 'You log assignments and their deadlines manually or via CSV import. ProcrastiMap records when you mark them complete and builds your heatmap automatically.'
            },
            {
              q: 'Can academic advisors view my data?',
              a: 'Yes — you can generate a shareable read-only report link to share with your advisor or study group at any time.'
            },
            {
              q: 'What happens if I cancel my subscription?',
              a: 'You keep access until the end of your billing period. Your data is retained for 30 days after cancellation so you can export it.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="border-b border-[#21262d] pb-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        © {new Date().getFullYear()} ProcrastiMap. All rights reserved.
      </footer>
    </main>
  )
}
