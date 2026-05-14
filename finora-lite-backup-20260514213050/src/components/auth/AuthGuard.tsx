"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "@/lib/auth-storage";

/**
 * Wraps authenticated app shell: if there is no JWT, redirect to /login.
 * JWT lives in localStorage (set after login/register).
 */
export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    setAllowed(true);
  }, [router]);

  if (!allowed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-dim/5 font-manrope">
        <div className="text-center space-y-4">
          <div className="inline-block h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-hidden />
          <p className="text-sm font-bold text-on-surface-variant">Loading your workspace…</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
