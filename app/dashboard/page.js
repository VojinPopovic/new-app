"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        setUser(data.user);
        if (!data.user) {
          router.replace("/login");
        }
      })
      .catch(() => {
        if (!mounted) return;
        router.replace("/login");
      });
    return () => {
      mounted = false;
    };
  }, [router]);

  useEffect(() => {
    if (!user) return;
    let mounted = true;
    fetch(`/api/rokovi?email=${encodeURIComponent(user.email)}`)
      .then((r) => r.json())
      .then((d) => {
        if (!mounted) return;
        setPosts(d);
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-muted text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const stats = [
    { title: "Profile", value: "Complete", label: "All fields filled" },
    { title: "Posts", value: posts.length, label: "Shared with community" },
    { title: "Groups", value: "0", label: "Joined discussions" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-40">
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
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.replace("/logout")}
                className="text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <aside className="w-full lg:w-72 flex-shrink-0 space-y-6">
            <div className="rounded-full bg-primary/10 p-1">
              <img
                src={user.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`}
                alt={user.name}
                className="rounded-full h-24 w-24 object-cover border border-border/50"
              />
            </div>
            <h2 className="text-lg font-semibold text-center">{user.name}</h2>
            <p className="text-sm text-muted text-center">{user.email}</p>
            <div className="pt-4 border-t border-border/50">
              <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">Quick actions</p>
              <div className="space-y-2">
                <Link
                  href="/page1"
                  className="flex items-center gap-3 rounded-xl bg-card p-3 text-sm font-medium border border-border hover:bg-muted/50 transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">✏️</span>
                  Create post
                </Link>
                <Link
                  href={`/profile?email=${encodeURIComponent(user.email)}`}
                  className="flex items-center gap-3 rounded-xl bg-card p-3 text-sm font-medium border border-border hover:bg-muted/50 transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">👤</span>
                  View profile
                </Link>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted">Welcome back, {user.name}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {stats.map((stat) => (
                <StatCard key={stat.title} {...stat} />
              ))}
            </div>

            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold">Activity</h2>
                  <p className="text-sm text-muted">Recent posts and updates</p>
                </div>
                <Link
                  href="/page1"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View all
                </Link>
              </div>
              {posts.length === 0 ? (
                <div className="rounded-xl border border-border bg-background/50 p-6">
                  <p className="text-muted text-center py-8">No recent activity yet. Start by creating a post.</p>
                </div>
              ) : (
                <div className="space-y-5">
                  {posts.map((p) => (
                    <div key={p._id} className="rounded-xl border border-border bg-background p-5 relative">
                      {p.text && (
                        <p className="mb-3 leading-relaxed whitespace-pre-wrap">{p.text}</p>
                      )}
                      <div className="flex gap-2 mt-3 flex-wrap">
                        {p.images?.map((img, i) => (
                          <img
                            key={i}
                            src={img}
                            alt="post"
                            className="h-24 w-24 object-cover rounded-lg border border-border/50"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, label }) {
  return (
    <div className="card-hover rounded-2xl border border-border bg-card p-6">
      <p className="text-sm font-semibold text-muted">{title}</p>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <p className="mt-1 text-xs text-muted">{label}</p>
    </div>
  );
}
