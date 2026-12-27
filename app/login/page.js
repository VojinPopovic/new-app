"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((data) => {
        setChecked(true);
        if (data.user) {
          router.replace("/dashboard");
        }
      })
      .catch(() => setChecked(true));
  }, [router]);

  if (!checked) {
    return null;
  }

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const redirectUri = `${process.env.NEXT_PUBLIC_NEXTAUTH_URL ?? "http://localhost:3000"}/api/auth/google/callback`;

  const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${encodeURIComponent(clientId ?? "")}` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    `&response_type=code` +
    `&scope=openid%20email%20profile` +
    `&access_type=offline` +
    `&prompt=consent`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2">
              <span className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                M
              </span>
              <span className="font-bold text-xl tracking-tight">MašinacNet<span className="text-blue-600">Net</span></span>
            </Link>
            <Link href="/" className="text-sm font-medium hover:text-blue-600 transition-colors">
              Back to home
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="rounded-2xl border border-border bg-background p-8 shadow-lg">
            <div className="text-center mb-8">
              <span className="w-12 h-12 rounded bg-blue-50 flex items-center justify-center text-blue-600 text-2xl mx-auto mb-4">
                M
              </span>
              <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
              <p className="text-muted-foreground mt-2">
                Sign in to your MašinacNet account
              </p>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  if (!clientId) {
                    alert("Google OAuth is not configured. Add NEXT_PUBLIC_GOOGLE_CLIENT_ID to .env.local");
                    return;
                  }
                  window.location.href = googleAuthUrl;
                }}
                className="w-full flex h-11 items-center justify-center gap-3 rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 9.99 1 12.79 1 15.93s.43 5.94 1.18 8.43l3.66-2.83c-.6-1.2-.95-2.57-.95-4.01" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.57 2.77c.87-2.6 3.3-4.46 6.25-4.46" />
                </svg>
                Continue with Google
              </button>
              <p className="text-xs text-muted-foreground text-center">
                By continuing, you agree to our Terms and Privacy Policy.
              </p>
            </form>

            <div className="relative mt-8">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground"> Or continue with email </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <Link
                href="/signup"
                className="flex h-11 w-full items-center justify-center rounded-lg border border-input bg-background px-4 py-2 text-sm font-semibold transition-colors hover:bg-muted"
              >
                Create account
              </Link>
              <Link
                href="/forgot-password"
                className="flex h-11 w-full items-center justify-center rounded-lg border border-input bg-background px-4 py-2 text-sm font-semibold transition-colors hover:bg-muted text-right"
              >
                Forgot password?
              </Link>
            </div>

            <div className="mt-8 p-4 rounded-lg border border-blue-100 bg-blue-50 text-sm text-blue-800">
              <p className="font-semibold mb-1">Faculty email required</p>
              <p className="leading-relaxed">
                Sign up with your @mas.bg.ac.rs email to join the Mašinac community.
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-border/50 bg-background py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-muted-foreground">
            Faculty of Mechanical Engineering in Belgrade student network
          </p>
        </div>
      </footer>
    </div>
  );
}
