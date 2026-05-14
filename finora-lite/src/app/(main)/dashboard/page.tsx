"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchDashboardSummary } from "@/services/dashboardService";
import { fetchTransactions } from "@/services/transactionService";
import type { DashboardSummary, Transaction } from "@/services/types";
import { formatSignedUsd, formatUsd } from "@/lib/format-currency";
import { badgeClassForType, iconForCategory } from "@/lib/transaction-ui";

function aggregateTopExpenseCategories(transactions: Transaction[], limit: number) {
  const map = new Map<string, number>();
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    const key = t.category?.trim() || "Uncategorized";
    map.set(key, (map.get(key) ?? 0) + t.amount);
  }
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const [s, txs] = await Promise.all([fetchDashboardSummary(), fetchTransactions()]);
      setSummary(s);
      setTransactions(txs);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const recent = useMemo(() => transactions.slice(0, 8), [transactions]);

  const topCats = useMemo(() => aggregateTopExpenseCategories(transactions, 2), [transactions]);

  const incomeBarPct = useMemo(() => {
    if (!summary) return 0;
    const t = summary.total_income + summary.total_expense;
    if (t <= 0) return 0;
    return Math.round((summary.total_income / t) * 100);
  }, [summary]);

  const expenseBarPct = useMemo(() => {
    if (!summary) return 0;
    const t = summary.total_income + summary.total_expense;
    if (t <= 0) return 0;
    return Math.round((summary.total_expense / t) * 100);
  }, [summary]);

  if (loading && !summary) {
    return (
      <div className="p-unit-lg max-w-container-max mx-auto">
        <p className="text-sm font-bold text-on-surface-variant">Loading dashboard…</p>
      </div>
    );
  }

  return (
    <div className="p-unit-lg pb-unit-xl max-w-container-max mx-auto space-y-unit-lg">
      {error && (
        <div className="rounded-2xl border border-error/30 bg-error/10 px-4 py-3 text-sm font-bold text-error" role="alert">
          {error}
          <button type="button" className="ml-3 underline" onClick={() => void load()}>
            Retry
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-unit-lg">
        <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0px_4px_20px_rgba(16,185,129,0.05)] border border-primary/5 hover:border-primary/20 transition-all group">
          <p className="text-label-md font-bold text-on-surface-variant/60 uppercase tracking-widest mb-2">Total Balance</p>
          <h2 className="text-4xl font-black text-on-surface tracking-tight">
            {summary ? formatUsd(summary.total_balance) : "—"}
          </h2>
          <div className="mt-6 flex items-center gap-2 text-primary font-bold">
            <span className="material-symbols-outlined !text-xl">account_balance_wallet</span>
            <span className="text-sm">All-time from your transactions</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0px_4px_20px_rgba(16,185,129,0.05)] border border-primary/5 hover:border-primary/20 transition-all group">
          <p className="text-label-md font-bold text-on-surface-variant/60 uppercase tracking-widest mb-2">Total Income</p>
          <h2 className="text-4xl font-black text-primary tracking-tight">
            {summary ? formatUsd(summary.total_income) : "—"}
          </h2>
          <div className="mt-6">
            <div className="w-full bg-outline-variant/10 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-primary h-full rounded-full shadow-[0_0_10px_rgba(0,108,73,0.3)]"
                style={{ width: `${incomeBarPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0px_4px_20px_rgba(16,185,129,0.05)] border border-primary/5 hover:border-primary/20 transition-all group">
          <p className="text-label-md font-bold text-on-surface-variant/60 uppercase tracking-widest mb-2">Total Expenses</p>
          <h2 className="text-4xl font-black text-on-surface-variant tracking-tight">
            {summary ? formatUsd(summary.total_expense) : "—"}
          </h2>
          <div className="mt-6">
            <div className="w-full bg-outline-variant/10 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-on-surface-variant/40 h-full rounded-full"
                style={{ width: `${expenseBarPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-unit-lg">
        <div className="lg:col-span-2 bg-surface-container-lowest p-10 rounded-[2.5rem] shadow-[0px_4px_20px_rgba(16,185,129,0.05)] border border-primary/5">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-black text-on-surface">Cash flow snapshot</h3>
            <span className="text-label-sm font-bold text-on-surface-variant/60">Income vs expense totals</span>
          </div>
          <div className="relative h-[220px] w-full mt-4 flex items-end justify-center gap-16 px-8">
            <div className="flex flex-col items-center gap-2">
              <div
                className="w-20 rounded-t-2xl bg-primary shadow-lg shadow-primary/20 transition-all"
                style={{
                  height: summary && summary.total_income + summary.total_expense > 0
                    ? `${Math.max(12, (summary.total_income / (summary.total_income + summary.total_expense)) * 180)}px`
                    : "12px",
                }}
              />
              <span className="text-xs font-black text-on-surface-variant uppercase tracking-widest">Income</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div
                className="w-20 rounded-t-2xl bg-primary/25 transition-all"
                style={{
                  height: summary && summary.total_income + summary.total_expense > 0
                    ? `${Math.max(12, (summary.total_expense / (summary.total_income + summary.total_expense)) * 180)}px`
                    : "12px",
                }}
              />
              <span className="text-xs font-black text-on-surface-variant uppercase tracking-widest">Expense</span>
            </div>
          </div>
        </div>

        <div className="space-y-unit-lg">
          <div className="bg-primary p-10 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.2),_transparent)] pointer-events-none" />
            <h4 className="text-xl font-black mb-6 flex items-center gap-3">
              <span className="material-symbols-outlined !text-2xl">savings</span>
              Net position
            </h4>
            <p className="text-white/80 font-bold text-sm mb-4">Income minus expenses (all time)</p>
            <p className="text-4xl font-black">{summary ? formatUsd(summary.total_balance) : "—"}</p>
            <Link
              href="/transactions"
              className="mt-8 inline-flex w-full justify-center py-4 bg-white text-primary font-black text-sm rounded-2xl hover:bg-surface-bright transition-all active:scale-95 shadow-lg"
            >
              Manage transactions
            </Link>
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-[0px_4px_20px_rgba(16,185,129,0.05)] border border-primary/5">
            <h4 className="text-label-md font-bold text-on-surface-variant/60 uppercase tracking-widest mb-8">Top expense categories</h4>
            <div className="space-y-6">
              {topCats.length === 0 && (
                <p className="text-sm font-bold text-on-surface-variant/60">No expense data yet — add a few expenses.</p>
              )}
              {topCats.map(([name, total]) => (
                <div key={name} className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                    <span className="material-symbols-outlined !text-2xl">{iconForCategory(name)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between font-bold text-on-surface text-sm mb-2">
                      <span>{name}</span>
                      <span>{formatUsd(total)}</span>
                    </div>
                    <div className="w-full bg-outline-variant/10 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-orange-400 h-full rounded-full shadow-[0_0_8px_rgba(251,146,60,0.3)]"
                        style={{
                          width: `${topCats[0]?.[1] ? Math.min(100, Math.round((total / topCats[0][1]) * 100)) : 0}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 bg-surface-container-lowest p-10 rounded-[2.5rem] shadow-[0px_4px_20px_rgba(16,185,129,0.05)] border border-primary/5">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-black text-on-surface">Recent transactions</h3>
            <Link href="/transactions" className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
              View all
              <span className="material-symbols-outlined !text-lg">arrow_forward</span>
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-on-surface-variant/40 font-bold text-xs uppercase tracking-widest border-b border-outline-variant/10">
                  <th className="pb-6 px-4">Title</th>
                  <th className="pb-6 px-4">Category</th>
                  <th className="pb-6 px-4">Date</th>
                  <th className="pb-6 px-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {recent.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-8 px-4 text-sm font-bold text-on-surface-variant/70">
                      No transactions yet. Open Transactions to add your first entry.
                    </td>
                  </tr>
                )}
                {recent.map((tx) => (
                  <tr key={tx.id} className="group hover:bg-surface-container-low/50 transition-all duration-300">
                    <td className="py-6 px-4">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-surface-container flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                          <span className="material-symbols-outlined text-primary !text-2xl">
                            {iconForCategory(tx.category)}
                          </span>
                        </div>
                        <div>
                          <p className="font-black text-on-surface text-sm">{tx.title}</p>
                          <p className="text-xs font-medium text-on-surface-variant/60 capitalize">{tx.type}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-4">
                      <span
                        className={`px-4 py-1.5 ${badgeClassForType(tx.type)} rounded-full text-[10px] font-black uppercase tracking-widest`}
                      >
                        {tx.category || "—"}
                      </span>
                    </td>
                    <td className="py-6 px-4 text-xs font-bold text-on-surface-variant/60">
                      {new Date(tx.created_at).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td
                      className={`py-6 px-4 text-sm font-black text-right ${
                        tx.type === "income" ? "text-primary" : "text-on-surface"
                      }`}
                    >
                      {formatSignedUsd(tx.amount, tx.type)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
