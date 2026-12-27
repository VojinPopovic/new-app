import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen selection:bg-blue-600 selection:text-white">
      <nav className="fixed w-full z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2">
              <span className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                M
              </span>
              <span className="font-bold text-xl tracking-tight">Mašinac<span className="text-blue-600">Net</span></span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Features
              </Link>
              <Link href="#about" className="text-sm font-medium hover:text-blue-600 transition-colors">
                About
              </Link>
              <Link href="/login" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Join
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-600 bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                Join
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-blue-50/40 lg:bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,_rgba(59,130,246,0.15),_transparent)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 mb-6 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold tracking-wide uppercase">
            Social network for Mašinski fakultet students & alumni
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6">
            The network for<span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"> mechanical engineers</span>
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Connect with classmates, share projects, find collaborators, and build your career — all in one place built for the Faculty of Mechanical Engineering in Belgrade.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="flex h-12 w-full sm:w-auto items-center justify-center rounded-lg bg-blue-600 px-6 text-white font-semibold shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-colors"
            >
              Get started — it's free
            </Link>
            <Link
              href="#features"
              className="flex h-12 w-full sm:w-auto items-center justify-center rounded-lg border border-input bg-background px-6 font-semibold hover:bg-muted transition-colors"
            >
              See features
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Built for mechanical engineers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to survive and thrive at Mašinac, from first year to graduation and beyond.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="👥"
              title="Class groups"
              description="Connect with your year, your shift, and your subject groups. Never miss an exam deadline again."
            />
            <FeatureCard
              icon="⚙️"
              title="Project teams"
              description="Find teammates for your Zavrsni rad, build project portfolios, and showcase your work."
            />
            <FeatureCard
              icon="💼"
              title="Career connections"
              description="Connect with alumni working at FCA, Mihajlovac, Gorenje, and top engineering firms worldwide."
            />
          </div>
        </div>
      </section>

      <section id="about" className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6">For students, by students</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                MašinacNet is made by and for the community of the Faculty of Mechanical Engineering in Belgrade. No ads, no noise — just engineers helping engineers.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-lg">
                  <span className="text-blue-600">✓</span> Verified @mas.bg.ac.rs emails
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <span className="text-blue-600">✓</span> Groups by year and subject
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <span className="text-blue-600">✓</span> Project and team builder
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <span className="text-blue-600">✓</span> Alumni network
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl border border-border bg-background p-8 shadow-lg">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="h-16 rounded-lg bg-muted animate-pulse"></div>
                  <div className="h-16 rounded-lg bg-muted animate-pulse"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 rounded bg-muted animate-pulse w-3/4"></div>
                  <div className="h-4 rounded bg-muted animate-pulse w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Ready to join?</h2>
          <p className="text-muted-foreground mb-10">
            Sign up with your faculty email and connect with hundreds of mechanical engineers.
          </p>
          <Link
            href="/login"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-white font-semibold shadow-lg shadow-blue-500/40 hover:bg-blue-700 transition-colors"
          >
            Join MašinacNet
          </Link>
        </div>
      </section>

      <footer className="border-t border-border/50 bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-sm">M</span>
            <span className="font-bold text-sm tracking-tight">MašinacNet</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Faculty of Mechanical Engineering in Belgrade student network
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-xl border border-border bg-background p-8 hover:border-blue-200 transition-colors">
      <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-2xl mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
