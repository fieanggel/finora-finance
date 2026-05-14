"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { login } from "@/services/authService";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-background min-h-screen flex items-center justify-center font-manrope">
      <main className="w-full min-h-screen flex flex-col lg:flex-row overflow-y-auto">
        <section className="hidden lg:flex w-1/2 relative items-center justify-center bg-white p-12 lg:p-20 border-r border-outline/5">
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#10B981 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative z-10 w-full max-w-lg flex flex-col items-center">
            <div className="w-full max-h-[450px] relative mb-12 flex justify-center">
              <img
                alt="Finora Lite Illustration"
                className="max-h-full w-auto object-contain drop-shadow-2xl animate-float"
                src="/img-loginpage.png"
              />
            </div>
            <div className="mt-unit-xl text-center space-y-unit-sm">
              <h2 className="text-headline-lg text-primary tracking-tight font-black">Finora Lite</h2>
              <p className="text-body-lg text-on-surface-variant max-w-sm mx-auto">
                Your minimalist companion for precise financial tracking and smarter growth.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full lg:w-1/2 flex flex-col items-center justify-center p-margin-mobile md:p-margin-desktop bg-background">
          <div className="lg:hidden mb-unit-xl flex items-center gap-unit-sm">
            <span
              className="material-symbols-outlined text-primary text-3xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              savings
            </span>
            <span className="text-headline-md text-primary font-bold">Finora Lite</span>
          </div>

          <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl p-unit-lg md:p-unit-xl shadow-[0px_4px_20px_rgba(16,185,129,0.05)] border border-outline-variant/30">
            <header className="mb-unit-lg text-center lg:text-left">
              <h1 className="text-headline-md text-on-surface mb-unit-xs font-black">Welcome Back</h1>
              <p className="text-body-sm text-on-surface-variant">Please enter your details to sign in.</p>
            </header>

            {error && (
              <div
                className="mb-unit-md rounded-xl border border-error/30 bg-error/10 px-4 py-3 text-sm font-bold text-error"
                role="alert"
              >
                {error}
              </div>
            )}

            <form className="space-y-unit-md" onSubmit={onSubmit}>
              <div className="space-y-unit-xs">
                <label className="text-label-md text-on-surface-variant block font-bold" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-body-md">
                    mail
                  </span>
                  <input
                    className="w-full pl-10 pr-4 py-3 bg-white border border-outline-variant rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-body-md text-on-surface"
                    id="email"
                    placeholder="name@example.com"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-unit-xs">
                <label className="text-label-md text-on-surface-variant block font-bold" htmlFor="password">
                  Password
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-body-md">
                    lock
                  </span>
                  <input
                    className="w-full pl-10 pr-4 py-3 bg-white border border-outline-variant rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-body-md text-on-surface"
                    id="password"
                    placeholder="••••••••"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between py-unit-xs">
                <label className="flex items-center cursor-pointer group">
                  <input className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary/20 cursor-pointer" type="checkbox" />
                  <span className="ml-2 text-body-sm text-on-surface-variant group-hover:text-primary transition-colors">
                    Remember me
                  </span>
                </label>
                <span className="text-label-sm text-on-surface-variant/50 font-bold">Forgot password?</span>
              </div>

              <button
                className="w-full py-4 bg-gradient-to-b from-primary to-primary-container text-white font-bold text-label-md rounded-2xl shadow-lg hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 mt-unit-sm disabled:opacity-60"
                type="submit"
                disabled={loading}
              >
                {loading ? "Signing in…" : "Sign In"}
              </button>
            </form>

            <div className="mt-unit-xl text-center border-t border-outline/5 pt-6">
              <p className="text-body-sm text-on-surface-variant">
                Don&apos;t have an account?
                <Link className="text-primary font-bold hover:underline ml-1" href="/register">
                  Sign up
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-unit-xl flex gap-unit-md text-label-sm text-on-surface-variant/60 font-medium">
            <span className="hover:text-primary transition-colors">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-primary transition-colors">Terms of Service</span>
          </div>
        </section>
      </main>
    </div>
  );
}
