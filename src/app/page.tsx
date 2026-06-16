import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-x-hidden">
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#030712]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-violet-500/30">
                S
              </div>
              <span className="text-white font-bold text-lg tracking-tight">SiteDrop</span>
            </Link>
            <nav className="hidden md:flex items-center gap-7">
              <a href="#features" className="text-gray-400 hover:text-white text-sm transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-400 hover:text-white text-sm transition-colors">How it works</a>
              <a href="#pricing" className="text-gray-400 hover:text-white text-sm transition-colors">Pricing</a>
              <Link href="/dashboard" className="text-gray-400 hover:text-white text-sm transition-colors">Tutorials</Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-gray-400 hover:text-white text-sm font-medium transition-colors px-4 py-2">
              Log in
            </Link>
            <Link
              href="/dashboard"
              className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative pt-24 pb-20 px-6 overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-40 left-1/4 w-[400px] h-[400px] bg-indigo-600/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium px-4 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            200M+ local businesses in our database
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            Find leads. Build websites.
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              Close deals.
            </span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover local businesses that don&apos;t have websites, generate a stunning AI site in seconds,
            and land your first client — all from one tab.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-all text-base shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:-translate-y-0.5"
            >
              Start for free →
            </Link>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-3.5 rounded-xl transition-all text-base"
            >
              <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs">▶</span>
              See how it works
            </a>
          </div>

          {/* Browser Mockup */}
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute -inset-1 bg-gradient-to-b from-violet-500/20 to-transparent rounded-2xl blur-xl" />
            <div className="relative bg-gray-900 rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-950/80 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-gray-800 rounded-md px-4 py-1 text-xs text-gray-400 max-w-xs mx-auto text-center">
                    app.sitedrop.ai/find
                  </div>
                </div>
              </div>
              {/* Fake dashboard screenshot */}
              <div className="flex h-80">
                {/* Mini sidebar */}
                <div className="w-52 bg-gray-950 border-r border-white/5 p-4 flex flex-col gap-1 shrink-0">
                  <div className="flex items-center gap-2 mb-4 px-2">
                    <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-purple-600" />
                    <span className="text-white text-xs font-bold">SiteDrop</span>
                  </div>
                  {['Dashboard', 'Find Leads', 'All Leads'].map((item, i) => (
                    <div
                      key={item}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs ${i === 1 ? 'bg-violet-600 text-white' : 'text-gray-500'}`}
                    >
                      <div className={`w-4 h-4 rounded ${i === 1 ? 'bg-white/20' : 'bg-gray-800'}`} />
                      {item}
                    </div>
                  ))}
                </div>
                {/* Main content */}
                <div className="flex-1 p-5 overflow-hidden">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="w-32 h-4 bg-white/10 rounded mb-1.5" />
                      <div className="w-48 h-2.5 bg-white/5 rounded" />
                    </div>
                    <div className="w-28 h-8 bg-violet-600/60 rounded-lg" />
                  </div>
                  {/* Lead rows */}
                  <div className="space-y-2">
                    {[
                      { name: "Mike's Auto Repair", cat: "Automotive", stars: 4.8, badge: "No Website", badgeColor: "bg-red-500/20 text-red-300" },
                      { name: "Sunrise Bakery", cat: "Food & Drink", stars: 4.9, badge: "No Website", badgeColor: "bg-red-500/20 text-red-300" },
                      { name: "Green Thumb Landscaping", cat: "Home Services", stars: 4.6, badge: "Generated", badgeColor: "bg-green-500/20 text-green-300" },
                      { name: "City Cuts Barbershop", cat: "Beauty", stars: 4.7, badge: "No Website", badgeColor: "bg-red-500/20 text-red-300" },
                    ].map((row) => (
                      <div key={row.name} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/5">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500/30 to-purple-500/30 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-white text-xs font-medium truncate">{row.name}</div>
                          <div className="text-gray-500 text-[10px]">{row.cat}</div>
                        </div>
                        <div className="text-yellow-400 text-[10px] shrink-0">★ {row.stars}</div>
                        <div className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${row.badgeColor}`}>{row.badge}</div>
                        <div className="w-16 h-5 bg-violet-600/40 rounded text-[9px] text-violet-300 flex items-center justify-center shrink-0">Generate</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <section className="py-10 px-6 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-gray-500 text-sm mb-8">Trusted by freelancers and agencies in 40+ countries</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {['Web Studios', 'Digital Agencies', 'Freelancers', 'Marketing Firms', 'Consultants'].map(label => (
              <div key={label} className="flex items-center gap-2 text-gray-600 text-sm font-medium">
                <div className="w-5 h-5 rounded bg-gray-800" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block text-xs font-semibold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full mb-4">
              Features
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">Everything you need to land clients fast</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              From prospecting to closing — SiteDrop handles the whole pipeline.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Feature 1 */}
            <div className="group relative bg-gray-900/60 border border-white/8 rounded-2xl p-7 hover:border-violet-500/30 transition-all hover:bg-gray-900/80">
              <div className="w-12 h-12 rounded-xl bg-violet-500/15 border border-violet-500/20 flex items-center justify-center text-2xl mb-5">
                🔍
              </div>
              <h3 className="text-white text-xl font-bold mb-3">Smart Lead Finder</h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Pull from 200M+ local businesses on Google. Search by city, niche, and distance.
                Every result comes with phone, email, address, and ratings.
              </p>
              <div className="flex flex-wrap gap-2">
                {['200M+ businesses', 'Phone & email', 'Star ratings', 'Location filter'].map(tag => (
                  <span key={tag} className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full border border-white/5">{tag}</span>
                ))}
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-gray-900/60 border border-white/8 rounded-2xl p-7 hover:border-violet-500/30 transition-all hover:bg-gray-900/80">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 border border-red-500/20 flex items-center justify-center text-2xl mb-5">
                🚫
              </div>
              <h3 className="text-white text-xl font-bold mb-3">No-Website Flag</h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Instantly sort to your hottest prospects — businesses with great reviews and
                zero online presence. These are your easiest closes.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Auto-detected', 'One-click filter', 'Hot lead scoring', 'Export CSV'].map(tag => (
                  <span key={tag} className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full border border-white/5">{tag}</span>
                ))}
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-gray-900/60 border border-white/8 rounded-2xl p-7 hover:border-violet-500/30 transition-all hover:bg-gray-900/80">
              <div className="w-12 h-12 rounded-xl bg-green-500/15 border border-green-500/20 flex items-center justify-center text-2xl mb-5">
                ⚡
              </div>
              <h3 className="text-white text-xl font-bold mb-3">AI Website Generator</h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Build a stunning, conversion-optimized website for any business in seconds.
                Type what you want, watch it come to life, tweak anything by asking.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Instant generation', 'All business types', 'Mobile-ready', 'SEO built-in'].map(tag => (
                  <span key={tag} className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full border border-white/5">{tag}</span>
                ))}
              </div>
            </div>

            {/* Feature 4 */}
            <div className="group relative bg-gray-900/60 border border-white/8 rounded-2xl p-7 hover:border-violet-500/30 transition-all hover:bg-gray-900/80">
              <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center text-2xl mb-5">
                💳
              </div>
              <h3 className="text-white text-xl font-bold mb-3">Built-in Invoicing</h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Create professional invoices, send them as PDF, and collect payment — all without
                leaving SiteDrop. Zero payment processor fees on your end.
              </p>
              <div className="flex flex-wrap gap-2">
                {['PDF invoices', 'No processor fees', 'Client portal', 'Payment tracking'].map(tag => (
                  <span key={tag} className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full border border-white/5">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Highlight stat banner ── */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-900/40 via-purple-900/30 to-indigo-900/40 border border-violet-500/20 p-12 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-600/10 via-transparent to-transparent pointer-events-none" />
            <div className="relative">
              <div className="text-6xl font-black text-white mb-2">$500 – $5,000</div>
              <div className="text-gray-300 text-xl mb-6">per website sold to local businesses</div>
              <p className="text-gray-400 max-w-lg mx-auto text-base">
                Freelancers and agencies using SiteDrop close website deals every week. The average
                site takes under 5 minutes to generate and deliver.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block text-xs font-semibold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full mb-4">
              How it works
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">From cold list to paid client in minutes</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              A repeatable system anyone can run from a laptop.
            </p>
          </div>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-[calc(12.5%-1px)] right-[calc(12.5%-1px)] h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '01', icon: '🔍', title: 'Search', desc: 'Enter a city and niche — plumber, salon, auto shop, anything. We pull every matching business.' },
                { step: '02', icon: '🚫', title: 'Filter', desc: 'Toggle "No Website" to surface your hottest leads. Businesses with reviews but no web presence.' },
                { step: '03', icon: '⚡', title: 'Generate', desc: 'Click Generate. Our AI builds a full, polished website in under 30 seconds — ready to show the client.' },
                { step: '04', icon: '💰', title: 'Close', desc: 'Send a proposal, issue an invoice, collect payment. Deliver the site and repeat.' },
              ].map((item) => (
                <div key={item.step} className="relative text-center">
                  <div className="inline-flex w-20 h-20 rounded-2xl bg-gray-900 border border-white/8 items-center justify-center text-3xl mb-5 relative z-10">
                    {item.icon}
                  </div>
                  <div className="text-xs font-bold text-violet-500 mb-2 tracking-widest">{item.step}</div>
                  <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block text-xs font-semibold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full mb-4">
              Pricing
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">Simple, honest pricing</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              No hidden fees. Cancel anytime. One closed deal more than pays for a year of SiteDrop.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Starter */}
            <div className="bg-gray-900/60 border border-white/8 rounded-2xl p-7 flex flex-col">
              <div className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-1">Starter</div>
              <div className="flex items-end gap-1 mb-1">
                <span className="text-4xl font-black text-white">$9</span>
                <span className="text-gray-500 text-sm pb-1">/month</span>
              </div>
              <p className="text-gray-500 text-sm mb-6">Perfect for freelancers just starting out.</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['50 leads per month', '5 AI website generations', 'No-website filter', 'Basic invoicing', 'Email support'].map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-gray-300 text-sm">
                    <span className="text-green-400 text-xs">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/dashboard" className="w-full text-center bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm border border-white/5">
                Get started
              </Link>
            </div>

            {/* Pro — highlighted */}
            <div className="relative bg-gradient-to-b from-violet-900/40 to-gray-900/60 border border-violet-500/40 rounded-2xl p-7 flex flex-col shadow-xl shadow-violet-500/10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-violet-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">Most popular</span>
              </div>
              <div className="text-violet-300 text-sm font-semibold uppercase tracking-widest mb-1">Pro</div>
              <div className="flex items-end gap-1 mb-1">
                <span className="text-4xl font-black text-white">$29</span>
                <span className="text-gray-500 text-sm pb-1">/month</span>
              </div>
              <p className="text-gray-400 text-sm mb-6">For active freelancers closing deals weekly.</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['500 leads per month', 'Unlimited AI generations', 'No-website filter', 'Full invoicing + PDF', 'Pipeline management', 'Priority support'].map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-gray-300 text-sm">
                    <span className="text-violet-400 text-xs">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/dashboard" className="w-full text-center bg-violet-600 hover:bg-violet-500 text-white font-semibold py-3 rounded-xl transition-all text-sm shadow-lg shadow-violet-500/30">
                Start free trial
              </Link>
            </div>

            {/* Agency */}
            <div className="bg-gray-900/60 border border-white/8 rounded-2xl p-7 flex flex-col">
              <div className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-1">Agency</div>
              <div className="flex items-end gap-1 mb-1">
                <span className="text-4xl font-black text-white">$79</span>
                <span className="text-gray-500 text-sm pb-1">/month</span>
              </div>
              <p className="text-gray-500 text-sm mb-6">For teams running high-volume outreach.</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['Unlimited leads', 'Unlimited AI generations', 'White-label websites', '5 team seats', 'Client CRM', 'Dedicated support'].map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-gray-300 text-sm">
                    <span className="text-green-400 text-xs">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/dashboard" className="w-full text-center bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm border border-white/5">
                Contact sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">What our users are saying</h2>
            <p className="text-gray-400 text-lg">Real freelancers. Real results.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "I closed my first $800 website deal 3 days after signing up. Found a local HVAC company, generated the site, sent the invoice. Done.",
                name: "Jordan M.",
                role: "Freelance Web Developer",
                stars: 5,
                avatar: "JM",
              },
              {
                quote: "The no-website filter is a cheat code. I filtered 400 restaurants, picked the top 20 by rating, and booked 4 calls in one afternoon.",
                name: "Priya S.",
                role: "Digital Agency Owner",
                stars: 5,
                avatar: "PS",
              },
              {
                quote: "I've tried other lead tools but SiteDrop actually connects prospecting to delivery. Having the invoice inside the same tool is huge.",
                name: "Carlos R.",
                role: "Marketing Consultant",
                stars: 5,
                avatar: "CR",
              },
            ].map((t) => (
              <div key={t.name} className="bg-gray-900/60 border border-white/8 rounded-2xl p-7">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-900/50 via-purple-900/40 to-indigo-900/50 border border-violet-500/25 p-16">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-600/15 via-transparent to-transparent pointer-events-none" />
            <div className="relative">
              <h2 className="text-4xl font-bold text-white mb-4">Ready to land your first client?</h2>
              <p className="text-gray-400 text-lg mb-10 max-w-lg mx-auto">
                Start free. No credit card required. Find your first lead in under 60 seconds.
              </p>
              <Link
                href="/dashboard"
                className="inline-block bg-violet-600 hover:bg-violet-500 text-white font-bold px-10 py-4 rounded-xl transition-all text-base shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:-translate-y-0.5"
              >
                Get started for free →
              </Link>
              <p className="text-gray-600 text-xs mt-5">No credit card · Cancel anytime · 5-minute setup</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-10">
            <div className="max-w-xs">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs">
                  S
                </div>
                <span className="text-white font-bold">SiteDrop</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Find local businesses without websites, build AI-powered sites in seconds, and close deals — all in one place.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-10 text-sm">
              <div>
                <div className="text-white font-semibold mb-4">Product</div>
                <ul className="space-y-2.5">
                  {['Features', 'Pricing', 'Tutorials', 'Changelog'].map(l => (
                    <li key={l}><a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-white font-semibold mb-4">Company</div>
                <ul className="space-y-2.5">
                  {['About', 'Blog', 'Careers', 'Press'].map(l => (
                    <li key={l}><a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-white font-semibold mb-4">Legal</div>
                <ul className="space-y-2.5">
                  {['Privacy', 'Terms', 'Cookies', 'DPA'].map(l => (
                    <li key={l}><a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">© 2025 SiteDrop. All rights reserved.</p>
            <div className="flex items-center gap-5">
              {['Twitter', 'LinkedIn', 'YouTube', 'TikTok'].map(s => (
                <a key={s} href="#" className="text-gray-600 hover:text-gray-400 text-sm transition-colors">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
