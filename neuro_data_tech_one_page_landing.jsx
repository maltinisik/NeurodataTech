export default function NeuroDataTechLanding() {
  return (
    <div className="min-h-screen w-full bg-gray-50 text-gray-900">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400" />
            <span className="font-semibold text-lg">NeuroDataTech</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#solutions" className="hover:text-indigo-600">Solutions</a>
            <a href="#process" className="hover:text-indigo-600">Process</a>
            <a href="#impact" className="hover:text-indigo-600">Impact</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
          <a href="#contact" className="ml-4 inline-flex items-center rounded-xl border border-indigo-600 px-3 py-1.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">Book a Call</a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white to-indigo-50" />
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
              Turn <span className="text-indigo-600">Data & AI</span> into Enterprise Outcomes
            </h1>
            <p className="mt-4 text-gray-600 text-lg">
              We help large enterprises identify technical debt, modernize legacy systems, and ship AI-powered capabilities—safely, fast, and at scale.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-xl bg-indigo-600 text-white px-5 py-3 text-sm font-medium hover:bg-indigo-700">Get a Proposal</a>
              <a href="#solutions" className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-medium hover:bg-gray-100">See Solutions</a>
            </div>
            <div className="mt-6 text-xs text-gray-500">Trusted by technology leaders in finance, telecom, and manufacturing.</div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl border border-gray-200 bg-white shadow-sm p-4">
              <div className="h-full w-full rounded-2xl bg-gradient-to-br from-indigo-100 via-white to-cyan-100 grid grid-cols-6 grid-rows-6 gap-2 p-4">
                <div className="col-span-3 row-span-3 rounded-xl bg-white shadow-inner p-3">
                  <div className="text-xs text-gray-500">AI Audit</div>
                  <div className="mt-1 h-2 w-3/4 rounded bg-indigo-100" />
                  <div className="mt-1 h-2 w-1/2 rounded bg-indigo-100" />
                  <div className="mt-3 text-sm font-medium">Tech Debt Score: <span className="text-indigo-600">B+</span></div>
                </div>
                <div className="col-span-3 row-span-2 rounded-xl bg-white shadow-inner p-3">
                  <div className="text-xs text-gray-500">Legacy → Modern</div>
                  <div className="mt-2 h-2 w-5/6 rounded bg-cyan-100" />
                  <div className="mt-1 h-2 w-2/3 rounded bg-cyan-100" />
                </div>
                <div className="col-span-2 row-span-3 rounded-xl bg-white shadow-inner p-3">
                  <div className="text-xs text-gray-500">ROI Forecast</div>
                  <div className="mt-2 h-24 w-full rounded bg-gray-100" />
                </div>
                <div className="col-span-4 row-span-3 rounded-xl bg-white shadow-inner p-3">
                  <div className="text-xs text-gray-500">AI Use Cases</div>
                  <ul className="mt-2 text-sm list-disc pl-5 space-y-1">
                    <li>Automated code assessment</li>
                    <li>GenAI copilots for ops</li>
                    <li>Predictive maintenance</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section id="solutions" className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {title: 'AI Technical Debt Audit', desc: 'Static + semantic analysis to quantify debt, hotspots, and risks across codebases.'},
            {title: 'Legacy Modernization', desc: 'Roadmaps to migrate to modern stacks (.NET/Java → cloud-native, microservices, event-driven).'},
            {title: 'Enterprise AI Rollout', desc: 'From PoC to production: LLM apps, RAG, MLOps, governance, and quality gates.'},
          ].map((c, i) => (
            <div key={i} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="text-sm font-semibold text-indigo-600">{String(i+1).padStart(2,'0')}</div>
              <h3 className="mt-2 text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-semibold">How We Work</h2>
        <div className="mt-6 grid md:grid-cols-4 gap-6">
          {[
            {t:'Discovery', d:'Stakeholder interviews, repo & infra access, success criteria.'},
            {t:'AI Audit', d:'Automated scans + expert review → debt score & modernization options.'},
            {t:'Pilot', d:'1–2 high-ROI use cases/prototypes with measurable KPIs.'},
            {t:'Scale', d:'Harden, govern, and scale to production across the enterprise.'},
          ].map((s, i) => (
            <div key={i} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-semibold">{i+1}</div>
              <h3 className="mt-3 font-semibold">{s.t}</h3>
              <p className="mt-1 text-sm text-gray-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact */}
      <section id="impact" className="mx-auto max-w-6xl px-4 py-14">
        <div className="rounded-3xl border border-gray-200 bg-white p-8 md:p-12 shadow-sm grid md:grid-cols-3 gap-6">
          {[
            {k:'30–50%', v:'Faster delivery', s:'via prioritized modernization & AI tooling'},
            {k:'20–35%', v:'Lower run costs', s:'cloud-native, right-sizing, automation'},
            {k:'90 days', v:'From PoC to Prod', s:'governed and measurable rollouts'},
          ].map((x, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="text-3xl font-semibold text-indigo-600">{x.k}</div>
              <div className="text-lg font-medium">{x.v}</div>
              <div className="text-sm text-gray-600">{x.s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-4xl px-4 py-16">
        <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-semibold">Let’s talk about your roadmap</h2>
          <p className="mt-2 text-gray-600">Tell us about your legacy landscape and AI goals. We’ll send a tailored proposal in 48 hours.</p>
          <form className="mt-6 grid md:grid-cols-2 gap-4">
            <input placeholder="Full name" className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <input placeholder="Work email" type="email" className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <input placeholder="Company" className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 md:col-span-2" />
            <textarea placeholder="What problems should we solve?" rows={4} className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 md:col-span-2" />
            <div className="md:col-span-2 flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-gray-600">
                <input type="checkbox" className="rounded border-gray-300" /> I agree to be contacted about my request.
              </label>
              <button type="button" className="rounded-xl bg-indigo-600 text-white px-5 py-3 text-sm font-medium hover:bg-indigo-700">Request Proposal</button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <div>© {new Date().getFullYear()} NeuroDataTech. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-indigo-600">Privacy</a>
            <a href="#" className="hover:text-indigo-600">Security</a>
            <a href="#" className="hover:text-indigo-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
