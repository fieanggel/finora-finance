"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/services/authService";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  function handleSignOut() {
    logout();
    router.push("/login");
    router.refresh();
  }

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: "dashboard" },
    { name: "Transactions", href: "/transactions", icon: "receipt_long" },
    { name: "Analytics", href: "/analytics", icon: "analytics" },
    { name: "Settings", href: "/settings", icon: "settings" },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container-lowest shadow-[0px_4px_20px_rgba(16,185,129,0.05)] flex flex-col py-unit-xl z-50">
      <div className="px-unit-lg mb-unit-xl">
        <h1 className="text-headline-md font-black text-primary tracking-tight">Finora Lite</h1>
        <p className="text-label-md font-bold text-on-surface-variant/70">Premium Finance</p>
      </div>
      <nav className="flex-1">
        <ul className="space-y-unit-xs">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-unit-md px-unit-lg py-unit-md transition-all duration-200 ${
                    isActive
                      ? "text-primary bg-primary/5 active-nav-border font-bold"
                      : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
                  }`}
                >
                  <span className="material-symbols-outlined">{item.icon}</span>
                  <span className="text-label-md">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="px-unit-lg mt-auto pb-unit-md">
        <button
          type="button"
          onClick={handleSignOut}
          className="flex items-center gap-unit-md px-unit-lg py-unit-md w-full text-on-surface-variant hover:text-error transition-colors"
        >
          <span className="material-symbols-outlined">logout</span>
          <span className="text-label-md font-bold">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
