"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user);
        setLoading(false);
        if (!data.user) {
          router.replace("/login");
        }
      })
      .catch(() => {
        setLoading(false);
        router.replace("/login");
      });
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2">
              <span className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                M
              </span>
              <span className="font-bold text-xl tracking-tight">MašinacNet<span className="text-blue-600">Net</span></span>
            </Link>
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.replace("/logout")}
                className="text-sm font-medium hover:text-blue-600 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:w-72 flex-shrink-0">
            <div className="rounded-full bg-muted p-1">
              <img
                src={user.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff`}
                alt={user.name}
                className="rounded-full h-24 w-24 object-cover"
              />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-center">{user.name}</h2>
            <p className="text-sm text-muted-foreground text-center">{user.email}</p>
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight mb-6">Dashboard</h1>
            <div className="grid md:grid-cols-3 gap-6">
              <StatCard title="Profile" value="Complete" />
              <StatCard title="Groups" value="0" />
              <StatCard title="Projects" value="0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="rounded-xl border border-border bg-background p-6">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}
