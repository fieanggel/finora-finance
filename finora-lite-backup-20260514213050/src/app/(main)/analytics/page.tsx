"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchDashboardSummary } from "@/services/dashboardService";
import { fetchTransactions } from "@/services/transactionService";
import type { DashboardSummary, Transaction } from "@/services/types";
import { formatUsd } from "@/lib/format-currency";

function expenseByCategory(transactions: Transaction[]) {
  const m = new Map<string, number>();
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    const k = t.category?.trim() || "Uncategorized";
    m.set(k, (m.get(k) ?? 0) + t.amount);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

const catColors = ["bg-primary", "bg-primary-container", "bg-secondary-container", "bg-tertiary-fixed"];

export default function AnalyticsPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const [s, txs] = await Promise.all([fetchDashboardSummary(), fetchTransactions()]);
      setSummary(s);
      setTransactions(txs);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load analytics");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const cats = useMemo(() => expenseByCategory(transactions), [transactions]);
  const top = cats[0];
  const topThree = useMemo(() => cats.slice(0, 3), [cats]);
  const totalExpense = summary?.total_expense ?? 0;

  const incomeVsExpenseHeights = useMemo(() => {
    if (!summary) return { inc: 20, exp: 20 };
    const t = summary.total_income + summary.total_expense;
    if (t <= 0) return { inc: 20, exp: 20 };
    return {
      inc: Math.max(15, Math.round((summary.total_income / t) * 100)),
      exp: Math.max(15, Math.round((summary.total_expense / t) * 100)),
    };
  }, [summary]);

  return (
    <div className="pt-8 pb-unit-xl px-unit-lg max-w-container-max mx-auto space-y-unit-xl">
      {error && (
        <div className="rounded-2xl border border-error/30 bg-error/10 px-4 py-3 text-sm font-bold text-error" role="alert">
          {error}
        </div>
      )}

      <section>
        <h2 className="text-3xl md:text-4xl font-black text-on-surface tracking-tight">Financial insights</h2>
        <p className="text-body-md text-on-surface-variant/70 mt-2 max-w-2xl">
          Numbers below are computed from your API data (all-time totals and expense categories).
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-unit-lg">
        <div className="bg-white p-8 rounded-[2.5rem] float-shadow flex flex-col gap-4 border border-outline/5 hover:border-primary/20 transition-all">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-inner">
              <span className="material-symbols-outlined !text-2xl">account_balance</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest mb-1">Net balance</p>
            <h3 className="text-3xl font-black text-on-surface tracking-tight">
              {loading ? "…" : summary ? formatUsd(summary.total_balance) : "—"}
            </h3>
          </div>
          <div className="w-full bg-outline-variant/10 h-2 rounded-full mt-2 overflow-hidden shadow-inner">
            <div
              className="bg-primary h-full rounded-full shadow-[0_0_10px_rgba(0,108,73,0.3)]"
              style={{
                width: summary && summary.total_income + summary.total_expense > 0
                  ? `${Math.min(100, Math.max(8, (summary.total_balance / (summary.total_income + summary.total_expense)) * 100 + 50))}%`
                  : "8%",
              }}
            />
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] float-shadow flex flex-col gap-4 border border-outline/5 hover:border-primary/20 transition-all">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-secondary-container/20 rounded-2xl text-secondary shadow-inner">
              <span className="material-symbols-outlined !text-2xl">payments</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest mb-1">Total expenses</p>
            <h3 className="text-3xl font-black text-on-surface tracking-tight">
              {loading ? "…" : summary ? formatUsd(summary.total_expense) : "—"}
            </h3>
          </div>
          <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">Sum of expense-type rows</p>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] float-shadow flex flex-col gap-4 border border-outline/5 hover:border-primary/20 transition-all">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-inner">
              <span className="material-symbols-outlined !text-2xl">shopping_bag</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest mb-1">Top expense category</p>
            <h3 className="text-3xl font-black text-on-surface tracking-tight">{top ? top[0] : "—"}</h3>
          </div>
          <p className="text-xs font-bold text-on-surface-variant/60 mt-2">
            Spent{" "}
            <span className="font-black text-primary">{top ? formatUsd(top[1]) : formatUsd(0)}</span> in that category
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-unit-lg">
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] float-shadow flex flex-col border border-outline/5 min-h-[380px]">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h4 className="text-2xl font-black text-on-surface">Income vs expenses</h4>
              <p className="text-sm font-bold text-on-surface-variant/50">Relative scale from your totals</p>
            </div>
          </div>

          <div className="flex-grow relative mt-4 flex items-end justify-center gap-12 px-4 min-h-[220px]">
            <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none px-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-full border-t border-outline/5" />
              ))}
            </div>
            <div className="flex items-end gap-8 z-10 h-[200px]">
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-16 bg-primary rounded-t-2xl shadow-lg shadow-primary/20"
                  style={{ height: `${incomeVsExpenseHeights.inc}%` }}
                />
                <span className="text-[10px] font-black text-on-surface-variant/40 uppercase">Income</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-16 bg-primary/20 rounded-t-2xl"
                  style={{ height: `${incomeVsExpenseHeights.exp}%` }}
                />
                <span className="text-[10px] font-black text-on-surface-variant/40 uppercase">Expenses</span>
              </div>
            </div>
          </div>

          <div className="flex gap-8 mt-10 pt-6 border-t border-outline/5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_8px_rgba(0,108,73,0.4)]" />
              <span className="text-xs font-black text-on-surface-variant uppercase tracking-widest">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary/20" />
              <span className="text-xs font-black text-on-surface-variant uppercase tracking-widest">Expenses</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] float-shadow flex flex-col border border-outline/5">
          <h4 className="text-2xl font-black text-on-surface mb-10">Spending by category</h4>
          <div className="relative flex justify-center py-6">
            <svg className="w-56 h-56 -rotate-90" viewBox="0 0 224 224">
              <circle cx="112" cy="112" fill="transparent" r="90" stroke="#f1f5f9" strokeWidth="20" />
              <circle
                cx="112"
                cy="112"
                fill="transparent"
                r="90"
                stroke="#10b981"
                strokeWidth="20"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 90}
                strokeDashoffset={2 * Math.PI * 90 * (1 - (totalExpense > 0 && top ? top[1] / totalExpense : 0))}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-on-surface tracking-tight">
                {loading ? "…" : formatUsd(totalExpense)}
              </span>
              <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em] mt-1">Expenses</span>
            </div>
          </div>

          <div className="space-y-4 mt-6">
            {topThree.length === 0 && (
              <p className="text-sm font-bold text-on-surface-variant/60">Add categorized expenses to see a breakdown.</p>
            )}
            {topThree.map(([name, value], i) => (
              <div
                key={name}
                className="flex justify-between items-center group cursor-pointer p-2 hover:bg-surface-container-low rounded-xl transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${catColors[i % catColors.length]} shadow-sm`} />
                  <span className="text-sm font-bold text-on-surface-variant group-hover:text-on-surface transition-colors">
                    {name}
                  </span>
                </div>
                <span className="font-black text-on-surface text-sm">{formatUsd(value)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-unit-lg">
        <div className="bg-white p-10 rounded-[3rem] float-shadow border border-outline/5">
          <h4 className="text-2xl font-black text-on-surface mb-10">Snapshot</h4>
          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined !text-2xl">trending_up</span>
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-baseline mb-1">
                  <p className="text-sm font-black text-on-surface">Total income</p>
                  <span className="text-sm font-black text-primary">
                    {summary ? formatUsd(summary.total_income) : "—"}
                  </span>
                </div>
                <p className="text-xs font-bold text-on-surface-variant/60">From GET /api/dashboard/summary</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl bg-secondary-container/20 flex items-center justify-center text-secondary shadow-inner group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined !text-2xl">receipt_long</span>
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-baseline mb-1">
                  <p className="text-sm font-black text-on-surface">Transactions loaded</p>
                  <span className="text-sm font-black text-secondary">{transactions.length}</span>
                </div>
                <p className="text-xs font-bold text-on-surface-variant/60">Rows returned from the API</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-low/30 p-10 rounded-[3rem] float-shadow border border-outline/5 relative overflow-hidden group">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-1000" />
          <h4 className="text-2xl font-black text-on-surface mb-6 relative z-10">Tip</h4>
          <p className="text-body-md text-on-surface-variant relative z-10 leading-relaxed">
            Use clear categories (e.g. &quot;Food&quot;, &quot;Rent&quot;) so analytics can group spending the way you expect.
          </p>
        </div>
      </section>
    </div>
  );
}
