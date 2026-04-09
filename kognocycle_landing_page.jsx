export default function KognoCycleLandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.18),transparent_35%),radial-gradient(circle_at_right,rgba(6,182,212,0.14),transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-200">
              Circular infrastructure for emerging markets
            </div>
            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              KognoCycle
            </h1>
            <p className="mt-4 text-xl font-light tracking-wide text-emerald-300 sm:text-2xl">
              Engineering circular energy systems
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              We design and implement circular energy infrastructure in emerging markets, connecting advanced international recycling technology with local operational ecosystems to transform waste into valuable resources.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="rounded-2xl bg-emerald-500 px-6 py-3 text-center font-medium text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                Explore partnership
              </a>
              <a
                href="#services"
                className="rounded-2xl border border-slate-700 px-6 py-3 text-center font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
              >
                View services
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-800 bg-slate-900/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 text-sm text-slate-300 sm:grid-cols-3 lg:px-8">
          <div>
            <span className="text-2xl font-semibold text-white">Germany + LatAm</span>
            <p className="mt-2">Technology transfer and strategic execution across regions.</p>
          </div>
          <div>
            <span className="text-2xl font-semibold text-white">REP-ready</span>
            <p className="mt-2">Infrastructure aligned with emerging extended producer responsibility frameworks.</p>
          </div>
          <div>
            <span className="text-2xl font-semibold text-white">From waste to value</span>
            <p className="mt-2">Recovering materials, building systems, and enabling circular growth.</p>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">About us</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Infrastructure for the next phase of the energy transition</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Renewable energy deployment is accelerating across emerging markets, but end-of-life infrastructure is lagging behind. KognoCycle closes that gap by designing circular systems for solar panel recycling, material recovery, traceability, and regulatory alignment.
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Our approach integrates strategy, operations, technology partnerships, and institutional alignment to help build a circular energy economy that is technically robust and regionally scalable.
            </p>
          </div>
          <div className="grid gap-6">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl shadow-black/20">
              <h3 className="text-xl font-semibold">Our mission</h3>
              <p className="mt-4 text-slate-300">
                To design and implement circular energy infrastructure in emerging markets so that the clean energy transition remains truly sustainable from installation to end of life.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl shadow-black/20">
              <h3 className="text-xl font-semibold">Our vision</h3>
              <p className="mt-4 text-slate-300">
                A world where energy systems are regenerative by design and valuable materials remain in circulation instead of becoming unmanaged waste.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-900/70 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">What we do</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Services designed to build circular infrastructure</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: 'Strategic market design',
                text: 'Feasibility analysis, stakeholder mapping, and business model design for circular energy systems.',
              },
              {
                title: 'Technology transfer',
                text: 'Connection with advanced recycling technology providers and adaptation to local operational contexts.',
              },
              {
                title: 'Pilot implementation',
                text: 'Design and structuring of pilot projects, including coordination, planning, and execution support.',
              },
              {
                title: 'Regulatory alignment',
                text: 'Support for REP-oriented models, traceability frameworks, and institutional engagement.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-950 p-8">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {[
            {
              number: '01',
              title: 'Assess',
              text: 'We identify the regulatory, technical, and market conditions needed to build a viable circular infrastructure model.',
            },
            {
              number: '02',
              title: 'Connect',
              text: 'We connect global technology capabilities with local operators, institutions, and implementation partners.',
            },
            {
              number: '03',
              title: 'Implement',
              text: 'We help structure pilots and operational pathways that can scale into long-term infrastructure platforms.',
            },
          ].map((step) => (
            <div key={step.number} className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
              <div className="text-sm font-semibold tracking-[0.2em] text-emerald-300">{step.number}</div>
              <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-4 text-slate-300">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-emerald-500/10 via-cyan-400/10 to-slate-950 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-emerald-400/20 bg-slate-900/80 p-10 text-center shadow-2xl shadow-black/20 sm:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Focus area</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">Solar panel recycling infrastructure for Latin America</h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Our first strategic focus is enabling end-of-life solutions for photovoltaic panels in Latin America through technology transfer, pilot deployment, and circular value chain design under emerging REP frameworks.
          </p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-10 rounded-[2rem] border border-slate-800 bg-slate-900 p-10 lg:grid-cols-2 lg:p-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Let’s build the circular energy economy together</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              We work with operators, technology providers, public institutions, and strategic partners that want to develop circular energy infrastructure in emerging markets.
            </p>
          </div>
          <div className="grid gap-4 text-slate-300">
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Email</p>
              <p className="mt-2 text-lg text-white">hello@kognocycle.com</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Partnerships</p>
              <p className="mt-2 text-lg text-white">Germany · Latin America · Emerging markets</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
