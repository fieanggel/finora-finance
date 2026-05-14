"use client";

import { useEffect, useState } from "react";
import { getStoredUser } from "@/lib/auth-storage";

export default function SettingsPage() {
  const [name, setName] = useState("User");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const u = getStoredUser();
    if (u) {
      setName(u.name);
      setEmail(u.email);
    }
  }, []);

  return (
    <div className="pt-8 pb-unit-xl px-unit-lg max-w-container-max mx-auto space-y-unit-xl">
      <div className="mb-unit-xl">
        <h2 className="text-3xl md:text-4xl font-black text-on-surface mb-2 tracking-tight">Account settings</h2>
        <p className="text-body-lg text-on-surface-variant/70">
          Profile data below comes from your last login (stored with the JWT in the browser).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-unit-lg">
        <section className="lg:col-span-8 bg-surface-container-lowest rounded-[2.5rem] p-10 float-shadow flex flex-col md:flex-row items-start md:items-center gap-10 border border-outline/5 relative overflow-hidden group">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-700" />

          <div className="relative z-10">
            <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden border-4 border-primary-container/20 p-1 bg-white shadow-xl flex items-center justify-center text-4xl font-black text-primary">
              {name.charAt(0).toUpperCase()}
            </div>
          </div>

          <div className="flex-grow relative z-10">
            <h3 className="text-2xl font-black text-on-surface tracking-tight">{name}</h3>
            <p className="text-body-md font-bold text-on-surface-variant/60 mb-6">{email || "—"}</p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                Signed in
              </span>
            </div>
          </div>

          <span className="relative z-10 px-8 py-3 bg-primary/10 text-primary font-black text-sm rounded-2xl border border-primary/20">
            Profile is read-only here
          </span>
        </section>

        <section className="lg:col-span-4 bg-surface-container-lowest rounded-[2.5rem] p-10 float-shadow border border-outline/5">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-inner">
              <span className="material-symbols-outlined !text-xl">palette</span>
            </div>
            <h3 className="text-xl font-black text-on-surface">Appearance</h3>
          </div>

          <div className="flex items-center justify-between p-6 bg-surface-container-low/30 rounded-3xl border border-outline/5 hover:border-primary/20 transition-all cursor-pointer group">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-on-surface-variant/60 group-hover:text-primary transition-colors">
                dark_mode
              </span>
              <div>
                <p className="text-sm font-black text-on-surface">Dark mode</p>
                <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest mt-1">
                  UI only (not wired to API)
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input className="sr-only peer" type="checkbox" readOnly />
              <div className="w-12 h-6 bg-outline-variant/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
            </label>
          </div>
        </section>

        <section className="lg:col-span-6 bg-surface-container-lowest rounded-[2.5rem] p-10 float-shadow border border-outline/5">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-inner">
              <span className="material-symbols-outlined !text-xl">lock</span>
            </div>
            <h3 className="text-xl font-black text-on-surface">Change password</h3>
          </div>
          <p className="text-sm font-bold text-on-surface-variant/70 mb-6">
            Password updates require a new backend endpoint. For now, change your password directly in the database or
            add a PUT /api/auth/password route later.
          </p>
          <form className="space-y-6 opacity-50 pointer-events-none" aria-disabled>
            <div>
              <label className="block text-xs font-black text-on-surface-variant/60 uppercase tracking-widest mb-3 ml-1">
                Current password
              </label>
              <input
                className="w-full bg-surface-container-low/50 border border-outline/10 rounded-2xl py-4 px-6 font-body-md"
                placeholder="••••••••"
                type="password"
                disabled
              />
            </div>
            <button type="button" className="w-full mt-4 bg-outline-variant/40 text-on-surface py-4 rounded-2xl font-black text-sm" disabled>
              Not connected to API
            </button>
          </form>
        </section>

        <section className="lg:col-span-6 bg-surface-container-lowest rounded-[2.5rem] p-10 float-shadow border border-outline/5">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-inner">
              <span className="material-symbols-outlined !text-xl">notifications_active</span>
            </div>
            <h3 className="text-xl font-black text-on-surface">Notifications</h3>
          </div>

          <div className="space-y-2">
            {[
              { title: "Email notifications", sub: "Requires backend preferences API", active: false },
              { title: "Push notifications", sub: "Not wired yet", active: false },
            ].map((n, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-6 hover:bg-surface-container-low/40 rounded-3xl transition-all group"
              >
                <div>
                  <p className="text-sm font-black text-on-surface group-hover:text-primary transition-colors">{n.title}</p>
                  <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest mt-1">{n.sub}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer opacity-50">
                  <input defaultChecked={n.active} className="sr-only peer" type="checkbox" disabled />
                  <div className="w-12 h-6 bg-outline-variant/30 rounded-full after:content-[''] after:absolute after:top-[4px] after:start-[4px] after:bg-white after:rounded-full after:h-4 after:w-4" />
                </label>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-12 flex flex-col md:flex-row justify-between items-center bg-surface-container-low/50 p-10 rounded-[2.5rem] border border-outline/5">
          <div className="text-on-surface-variant mb-6 md:mb-0">
            <p className="text-xs font-bold uppercase tracking-widest opacity-60">Session: JWT in localStorage</p>
            <p className="text-xs font-black text-primary/40 uppercase tracking-tighter mt-2">Finora Lite frontend</p>
          </div>
        </section>
      </div>
    </div>
  );
}
