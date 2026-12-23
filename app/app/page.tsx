
const features = [
  {
    icon: "✦",
    title: "AI Content Studio",
    description: "Create engaging social media posts, captions, hashtags and content calendars in seconds.",
    color: "from-purple-500/20 to-fuchsia-500/10",
  },
  {
    icon: "⌘",
    title: "Freelancer Studio",
    description: "Generate client proposals, Fiverr gig descriptions and professional emails.",
    color: "from-blue-500/20 to-purple-500/10",
  },
  {
    icon: "◈",
    title: "Brand Workspace",
    description: "Keep your brand voice, projects and creative ideas organized in one place.",
    color: "from-pink-500/20 to-purple-500/10",
  },
];

const steps = [
  ["01", "Choose your tool", "Select the AI workspace that matches your needs."],
  ["02", "Describe your idea", "Tell our AI what you want to create."],
  ["03", "Create & grow", "Get your content and make it your own."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090711] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600 text-lg">✦</span>
          CreatorCraft<span className="text-purple-400">AI</span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how-it-works" className="hover:text-white">How it works</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
        </div>

        <div className="flex items-center gap-3">
          <a href="#pricing" className="hidden text-sm text-gray-300 sm:block">Sign in</a>
          <a href="#features" className="rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold transition hover:bg-purple-500">
            Get Started →
          </a>
        </div>
      </nav>

      <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 text-center md:pt-28">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-700/20 blur-[120px]" />

        <div className="relative">
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs font-medium text-purple-300">
            <span>✦</span> YOUR CREATIVE WORKSPACE, REIMAGINED
          </div>

          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Turn your ideas into
            <span className="block bg-gradient-to-r from-purple-400 via-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
              something amazing.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            One intelligent workspace for creators and freelancers.
            Create content, craft proposals and grow your brand with AI.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="#features" className="rounded-xl bg-purple-600 px-7 py-4 text-sm font-semibold shadow-lg shadow-purple-900/30 transition hover:-translate-y-1 hover:bg-purple-500">
              Explore CreatorCraft AI →
            </a>
            <a href="#how-it-works" className="rounded-xl border border-white/10 bg-white/5 px-7 py-4 text-sm font-semibold transition hover:bg-white/10">
              See how it works
            </a>
          </div>

          <div className="mx-auto mt-20 max-w-4xl rounded-2xl border border-white/10 bg-[#13101e] p-3 text-left shadow-2xl shadow-purple-950/30">
            <div className="flex items-center gap-2 border-b border-white/10 px-3 pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-gray-500">CreatorCraft AI / Workspace</span>
            </div>

            <div className="grid gap-4 p-4 md:grid-cols-[1fr_1.5fr] md:p-7">
              <div>
                <p className="text-sm text-purple-300">✦ Welcome back</p>
                <h3 className="mt-3 text-2xl font-bold">Create something great.</h3>
                <p className="mt-3 text-sm leading-6 text-gray-500">Your ideas deserve better tools. What would you like to create today?</p>
                <div className="mt-6 space-y-3">
                  <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-3 text-sm">✦ AI Content Studio</div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3 text-sm text-gray-400">⌘ Freelancer Studio</div>
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-[#0c0a14] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">AI Content Generator</span>
                  <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">AI Powered</span>
                </div>
                <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm text-gray-500">
                  Describe what you want to create...
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-400">Instagram</span>
                  <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-400">LinkedIn</span>
                  <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-400">Facebook</span>
                </div>
                <div className="mt-5 rounded-lg bg-purple-600 px-4 py-3 text-center text-sm font-semibold">Generate Content ✦</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">Everything you need</p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">One workspace. Endless possibilities.</h2>
          <p className="mt-5 leading-7 text-gray-400">Powerful AI tools designed to make your everyday creative work easier.</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className={`rounded-2xl border border-white/10 bg-gradient-to-br ${feature.color} p-7 transition hover:-translate-y-1 hover:border-purple-500/40`}>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 text-2xl text-purple-300">
                {feature.icon}
              </div>
              <h3 className="mt-7 text-xl font-semibold">{feature.title}</h3>
              <p className="mt-4 text-sm leading-7 text-gray-400">{feature.description}</p>
              <a href="#how-it-works" className="mt-7 inline-block text-sm font-semibold text-purple-300">Explore feature →</a>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="border-y border-white/5 bg-white/[0.02] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">Simple workflow</p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">From idea to creation.</h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map(([number, title, description]) => (
              <div key={number} className="rounded-2xl border border-white/10 bg-[#100d19] p-7">
                <span className="text-4xl font-bold text-purple-400/70">{number}</span>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">Get started</p>
        <h2 className="mt-4 text-3xl font-bold md:text-5xl">Create more. Stress less.</h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
          Start exploring your creative potential with CreatorCraft AI.
        </p>
        <a href="#features" className="mt-9 inline-block rounded-xl bg-purple-600 px-8 py-4 text-sm font-semibold transition hover:bg-purple-500">
          Start creating for free →
        </a>
      </section>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>© 2026 CreatorCraft AI. All rights reserved.</p>
          <p>Made with ✦ for creators and freelancers.</p>
        </div>
      </footer>
    </main>
  );
}
