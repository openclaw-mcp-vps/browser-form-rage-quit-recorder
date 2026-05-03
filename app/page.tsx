export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Browser Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Stop Losing Sales to{' '}
          <span className="text-[#58a6ff]">Checkout Rage-Quits</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          RageQuit Recorder detects frantic clicks, furious typing, and form abandonment — then automatically captures a screen recording so you can fix the exact friction point.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Recording for $79/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 14-day trial. Cancel anytime.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🖱️</div>
            <h3 className="font-semibold text-white mb-1">Rage-Click Detection</h3>
            <p className="text-sm text-[#8b949e]">Triggers recording when users click the same element 3+ times in rapid succession.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">⌨️</div>
            <h3 className="font-semibold text-white mb-1">Frantic Typing Alerts</h3>
            <p className="text-sm text-[#8b949e]">Detects unusually fast or erratic keystrokes that signal user frustration in form fields.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🚪</div>
            <h3 className="font-semibold text-white mb-1">Abandonment Capture</h3>
            <p className="text-sm text-[#8b949e]">Records the final moments before a user leaves your checkout — see exactly what drove them away.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-16" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <div className="text-5xl font-extrabold text-white mb-1">$79</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited form tracking</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Up to 10,000 recordings/mo</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Rage-click, typing & abandonment triggers</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Analytics dashboard & heatmaps</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> One-line JS snippet install</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Email alerts on rage-quit spikes</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 py-12 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the tracking snippet work?</h3>
            <p className="text-sm text-[#8b949e]">Add one line of JavaScript to your checkout page. Our script monitors mouse events, keystroke patterns, and page-exit signals. When a rage-quit threshold is crossed, it silently captures a session recording and sends it to your dashboard.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Will it slow down my checkout page?</h3>
            <p className="text-sm text-[#8b949e]">No. The snippet is loaded asynchronously and weighs under 8 KB. Recordings are streamed in the background without blocking the main thread or affecting page performance scores.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is sensitive payment data captured?</h3>
            <p className="text-sm text-[#8b949e]">Never. Credit card fields, passwords, and any input marked <code className="bg-[#0d1117] px-1 rounded text-[#58a6ff]">type="password"</code> or with common PCI selectors are automatically masked before recording begins.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} RageQuit Recorder. All rights reserved.
      </footer>
    </main>
  )
}
