"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#about", label: "About" },
  { href: "#join", label: "Join" },
];

export default function Home() {
  const [user, setUser] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user);
        setChecked(true);
      })
      .catch(() => setChecked(true));
  }, []);

  if (!checked) {
    return null;
  }

  return (
    <div className="bg-background text-foreground min-h-screen selection:bg-primary/30 selection:text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary/40">
                M
              </div>
              <span className="font-bold text-xl tracking-tight">
                Mašinac<span className="text-primary">Net</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {user ? (
                <Link
                  href="/profile"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border/50 overflow-hidden"
                >
                  <img
                    src={user.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="btn-ghost text-sm px-5"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/login"
                    className="btn-primary text-sm px-6"
                  >
                    Get started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-32 lg:pt-56 lg:pb-40 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide uppercase mb-8">
            Social network for Mašinski fakultet students & alumni
          </span>
          <h1 className="text-5xl lg:text-8xl font-bold tracking-tight mb-8 leading-tight">
            Connect with the next generation of<span className="block text-gradient"> mechanical engineers</span>
          </h1>
          <p className="text-lg lg:text-xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed">
            Share exam prep, find collaborators, build your profile, and launch your career — built for the Faculty of Mechanical Engineering in Belgrade.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="btn-primary w-full sm:w-auto px-8 py-4 text-lg"
            >
              Join MašinacNet — it&apos;s free
            </Link>
            <Link
              href="#features"
              className="btn-ghost w-full sm:w-auto px-8 py-4 text-lg"
            >
              See features
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">Built for engineers</h2>
            <p className="text-muted max-w-2xl mx-auto">
              Everything you need to survive and thrive at Mašinac, from first year to graduation and beyond.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              href="/page1"
              icon="📝"
              title="Primeri rokova i kolokvijuma"
              description="Ispitni rokovi i kolokvijumi za sve predmete."
            />
            <FeatureCard
              href="/page2"
              icon="❓"
              title="Sta pita na usmenom?"
              description="Najčešća pitanja sa usmenih ispita."
            />
            <FeatureCard
              href="/page3"
              icon="📚"
              title="Gradivo"
              description="Nastavno gradivo, skripte i materijali."
            />
          </div>
        </div>
      </section>

      <section id="about" className="py-24 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">For students, by students</h2>
              <p className="text-muted mb-8 leading-relaxed">
                MašinacNet is made by and for the community of the Faculty of Mechanical Engineering in Belgrade. No ads, no noise — just engineers helping engineers.
              </p>
              <ul className="space-y-4">
                {[
                  "Verified @mas.bg.ac.rs emails",
                  "Groups by year and subject",
                  "Project and team builder",
                  "Alumni network",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-lg">
                    <span className="text-primary">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl border border-border bg-card p-8 shadow-2xl overflow-hidden">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="h-20 rounded-xl bg-muted animate-pulse"></div>
                  <div className="h-20 rounded-xl bg-muted animate-pulse"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-5 rounded bg-muted animate-pulse w-3/4"></div>
                  <div className="h-5 rounded bg-muted animate-pulse w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide uppercase mb-6">
            Ready to join?
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">Join hundreds of mechanical engineers</h2>
          <p className="text-muted mb-10 leading-relaxed">
            Sign up with your faculty email and connect with the Mašinac community.
          </p>
          <Link
            href="/login"
            className="btn-primary px-10 py-4 text-lg"
          >
            Create your account
          </Link>
        </div>
      </section>

      <footer className="border-t border-border/10 bg-background/80 backdrop-blur-sm py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
              M
            </div>
            <span className="font-bold text-sm tracking-tight">MašinacNet</span>
          </div>
          <p className="text-xs text-muted">
            Faculty of Mechanical Engineering in Belgrade student network
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ href, icon, title, description }) {
  return (
    <Link
      href={href}
      className="card-hover rounded-2xl border border-border bg-card p-8 hover:border-primary/50 block"
    >
      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-2xl mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted leading-relaxed">{description}</p>
    </Link>
  );
}
