"use client";

import { useEffect, useState } from "react";
import { getStoredUser } from "@/lib/auth-storage";

export default function DashboardTopBar() {
  const [displayName, setDisplayName] = useState("User");

  useEffect(() => {
    const u = getStoredUser();
    if (u?.name) setDisplayName(u.name);
  }, []);

  return (
    <header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-20 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-unit-lg z-40 border-b border-outline/5">
      <div className="flex-1 max-w-md">
        <div className="relative flex items-center">
          <span className="material-symbols-outlined absolute left-4 text-on-surface-variant text-body-md">search</span>
          <input
            className="w-full bg-surface-container-low/50 border border-outline/10 rounded-2xl pl-12 py-3 font-body-md text-body-md focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all outline-none"
            placeholder="Search transactions…"
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-unit-md">
        <button
          type="button"
          className="p-3 text-on-surface-variant hover:text-primary transition-all duration-200 hover:bg-primary/5 rounded-xl relative"
        >
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-3 right-3 w-2 h-2 bg-primary rounded-full border-2 border-white" />
        </button>
        <button
          type="button"
          className="p-3 text-on-surface-variant hover:text-primary transition-all duration-200 hover:bg-primary/5 rounded-xl"
        >
          <span className="material-symbols-outlined">help</span>
        </button>
        <div className="h-8 w-px bg-outline-variant/30 mx-unit-sm" />
        <div className="flex items-center gap-3 bg-surface-container-low/50 p-1.5 pr-4 rounded-2xl border border-outline/5 hover:border-primary/20 transition-all cursor-default group">
          <div className="h-9 w-9 rounded-xl bg-primary/15 flex items-center justify-center text-primary font-black text-sm">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div className="hidden lg:block">
            <p className="text-label-md font-black text-on-surface leading-none">{displayName}</p>
            <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest mt-1">Member</p>
          </div>
        </div>
      </div>
    </header>
  );
}
