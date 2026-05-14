"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { register } from "@/services/authService";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await register(name, email, password);
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-margin-mobile md:p-10 font-manrope">
      <main className="w-full max-w-[480px] mx-auto">
        <div className="text-center mb-unit-lg">
          <Link href="/" className="text-headline-xl text-primary font-black tracking-tighter">
            Finora Lite
          </Link>
        </div>

        <div className="bg-surface-container-lowest rounded-3xl float-shadow p-8 md:p-10 border border-outline/5">
          <div className="flex justify-center mb-unit-lg">
            <div className="relative w-full h-40 flex items-center justify-center overflow-hidden rounded-2xl bg-primary-container/5 border border-primary/10">
              <img
                alt="Registration brand illustration"
                className="max-h-full w-auto object-contain p-4 animate-float"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBC_-et9ijczIqmf0JM6jxkC4r6EeMsOsM0U3hwsHnYA_2YS8IdRVyvKe1N8G-9ALqEs7QyoWHZY_MQDAiY2YVb3l6CmRn0tDLEUnwOMxtNRDlAFsN5z_kVdLtezr5RKFOfmBqvz3IvYToubeeGHipljq6O7UPZaYAwnZW8yKQgYaCctKXkkE8k7GUTMVPfHvx57ZBsbOWy0hrc5p9RqVqExBLMWfp4yA_b7Rih5heRk6sH7Y74VYssv5WW4iFehOqp-CDg02R3lFo"
              />
            </div>
          </div>

          <div className="text-center mb-unit-lg">
            <h2 className="text-2xl font-black text-on-surface tracking-tight">Start your journey</h2>
            <p className="text-body-sm text-on-surface-variant mt-2">Create your account to sync with the Finora Lite API.</p>
          </div>

          {error && (
            <div
              className="mb-4 rounded-xl border border-error/30 bg-error/10 px-4 py-3 text-sm font-bold text-error"
              role="alert"
            >
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={onSubmit}>
            <div className="space-y-2">
              <label className="text-label-md text-on-surface-variant block font-bold" htmlFor="full_name">
                Full Name
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  person
                </span>
                <input
                  className="w-full pl-10 pr-4 py-3 bg-white border border-outline-variant rounded-xl text-body-md focus:outline-none focus:ring-4 focus:ring-primary-container/10 focus:border-primary transition-all placeholder:text-outline-variant"
                  id="full_name"
                  placeholder="John Doe"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-label-md text-on-surface-variant block font-bold" htmlFor="email">
                Email Address
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  mail
                </span>
                <input
                  className="w-full pl-10 pr-4 py-3 bg-white border border-outline-variant rounded-xl text-body-md focus:outline-none focus:ring-4 focus:ring-primary-container/10 focus:border-primary transition-all placeholder:text-outline-variant"
                  id="email"
                  placeholder="john@example.com"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-label-md text-on-surface-variant block font-bold" htmlFor="password">
                  Password
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                    lock
                  </span>
                  <input
                    className="w-full pl-10 pr-4 py-3 bg-white border border-outline-variant rounded-xl text-body-md focus:outline-none focus:ring-4 focus:ring-primary-container/10 focus:border-primary transition-all placeholder:text-outline-variant"
                    id="password"
                    placeholder="••••••••"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-label-md text-on-surface-variant block font-bold" htmlFor="confirm_password">
                  Confirm Password
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                    lock_reset
                  </span>
                  <input
                    className="w-full pl-10 pr-4 py-3 bg-white border border-outline-variant rounded-xl text-body-md focus:outline-none focus:ring-4 focus:ring-primary-container/10 focus:border-primary transition-all placeholder:text-outline-variant"
                    id="confirm_password"
                    placeholder="••••••••"
                    type="password"
                    autoComplete="new-password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <button
              className="w-full bg-gradient-to-b from-primary to-primary-container text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 mt-6 disabled:opacity-60"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating account…" : "Create Account"}
            </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-outline/5">
            <p className="text-body-sm text-on-surface-variant">
              Already have an account?
              <Link className="text-primary font-bold hover:underline underline-offset-4 ml-1" href="/login">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        <footer className="mt-unit-lg text-center space-y-3">
          <p className="text-label-sm text-outline/60 font-medium">© 2026 Finora Lite</p>
        </footer>
      </main>
    </div>
  );
}
