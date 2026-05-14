"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createTransaction,
  deleteTransaction,
  fetchTransactions,
  type TransactionInput,
} from "@/services/transactionService";
import { fetchDashboardSummary } from "@/services/dashboardService";
import type { DashboardSummary, Transaction } from "@/services/types";
import { formatSignedUsd, formatUsd } from "@/lib/format-currency";
import { badgeClassForType, iconForCategory } from "@/lib/transaction-ui";

type Filter = "all" | "income" | "expense";

export default function TransactionsPage() {
  const [list, setList] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState<TransactionInput>({
    title: "",
    amount: 0,
    type: "expense",
    category: "",
  });
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const [txs, s] = await Promise.all([fetchTransactions(), fetchDashboardSummary()]);
      setList(txs);
      setSummary(s);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    if (filter === "all") return list;
    return list.filter((t) => t.type === filter);
  }, [list, filter]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await createTransaction({
        ...form,
        amount: Number(form.amount),
      });
      setShowAdd(false);
      setForm({ title: "", amount: 0, type: "expense", category: "" });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Delete this transaction?")) return;
    try {
      await deleteTransaction(id);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(filtered, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "finora-transactions.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="pt-8 pb-unit-xl px-unit-lg max-w-container-max mx-auto space-y-unit-lg">
      {showAdd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-surface-container-lowest p-8 shadow-2xl border border-outline/10">
            <h3 className="text-xl font-black text-on-surface mb-2">New transaction</h3>
            <p className="text-sm font-bold text-on-surface-variant/70 mb-6">Sent to POST /api/transactions</p>
            <form className="space-y-4" onSubmit={handleCreate}>
              <div>
                <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest">Title</label>
                <input
                  className="mt-1 w-full rounded-xl border border-outline/15 bg-white px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/30"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest">Amount (USD)</label>
                <input
                  type="number"
                  min={0.01}
                  step={0.01}
                  className="mt-1 w-full rounded-xl border border-outline/15 bg-white px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/30"
                  value={form.amount || ""}
                  onChange={(e) => setForm((f) => ({ ...f, amount: parseFloat(e.target.value) || 0 }))}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest">Type</label>
                <select
                  className="mt-1 w-full rounded-xl border border-outline/15 bg-white px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/30"
                  value={form.type}
                  onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as "income" | "expense" }))}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest">Category</label>
                <input
                  className="mt-1 w-full rounded-xl border border-outline/15 bg-white px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="e.g. Groceries, Salary"
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  className="flex-1 rounded-xl border border-outline/20 py-3 text-sm font-black text-on-surface-variant hover:bg-surface-container-low"
                  onClick={() => setShowAdd(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 rounded-xl bg-primary py-3 text-sm font-black text-white shadow-lg disabled:opacity-50"
                >
                  {saving ? "Saving…" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-unit-md mb-8">
        <div>
          <h2 className="text-3xl font-black text-on-surface tracking-tight">Transactions</h2>
          <p className="text-body-md text-on-surface-variant/70">Data from GET /api/transactions (JWT required).</p>
        </div>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={exportJson}
            className="flex items-center gap-2 px-6 py-3 border border-outline/10 rounded-2xl font-bold text-sm text-on-surface hover:bg-surface-container transition-all active:scale-95 shadow-sm"
          >
            <span className="material-symbols-outlined !text-xl">file_download</span>
            Export
          </button>
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl font-bold text-sm hover:shadow-xl transition-all active:scale-95 shadow-lg"
          >
            <span className="material-symbols-outlined !text-xl">add</span>
            Add transaction
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-error/30 bg-error/10 px-4 py-3 text-sm font-bold text-error" role="alert">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-unit-lg">
        <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0px_4px_20px_rgba(16,185,129,0.05)] flex items-center gap-6 border border-primary/5 hover:border-primary/20 transition-all group">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined !text-2xl">trending_up</span>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest">Total income</p>
            <p className="text-2xl font-black text-on-surface tracking-tight">
              {summary ? formatUsd(summary.total_income) : loading ? "…" : "—"}
            </p>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0px_4px_20px_rgba(16,185,129,0.05)] flex items-center gap-6 border border-primary/5 hover:border-primary/20 transition-all group">
          <div className="w-14 h-14 rounded-2xl bg-error/10 flex items-center justify-center text-error group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined !text-2xl">trending_down</span>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest">Total expenses</p>
            <p className="text-2xl font-black text-on-surface tracking-tight">
              {summary ? formatUsd(summary.total_expense) : loading ? "…" : "—"}
            </p>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0px_4px_20px_rgba(16,185,129,0.05)] flex items-center gap-6 border border-primary/5 hover:border-primary/20 transition-all group">
          <div className="w-14 h-14 rounded-2xl bg-secondary-container/20 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined !text-2xl">account_balance_wallet</span>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest">Net balance</p>
            <p className="text-2xl font-black text-on-surface tracking-tight">
              {summary ? formatUsd(summary.total_balance) : loading ? "…" : "—"}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-surface-container-lowest rounded-[2.5rem] shadow-[0px_4px_20px_rgba(16,185,129,0.05)] overflow-hidden border border-primary/5">
        <div className="px-10 py-6 border-b border-outline/5 flex flex-col sm:flex-row sm:items-center justify-between gap-unit-md bg-surface-container-low/20">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-on-surface-variant/60">Showing:</span>
            <select
              className="bg-transparent border-none font-black text-sm text-primary focus:ring-0 cursor-pointer outline-none"
              value={filter}
              onChange={(e) => setFilter(e.target.value as Filter)}
            >
              <option value="all">All transactions</option>
              <option value="income">Income only</option>
              <option value="expense">Expenses only</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low/10">
                <th className="px-10 py-5 font-bold text-xs text-on-surface-variant/40 uppercase tracking-widest border-b border-outline/5">
                  Title
                </th>
                <th className="px-10 py-5 font-bold text-xs text-on-surface-variant/40 uppercase tracking-widest border-b border-outline/5">
                  Category
                </th>
                <th className="px-10 py-5 font-bold text-xs text-on-surface-variant/40 uppercase tracking-widest border-b border-outline/5">
                  Date
                </th>
                <th className="px-10 py-5 font-bold text-xs text-on-surface-variant/40 uppercase tracking-widest border-b border-outline/5 text-right">
                  Amount
                </th>
                <th className="px-10 py-5 border-b border-outline/5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-outline/5">
              {loading && (
                <tr>
                  <td colSpan={5} className="px-10 py-10 text-sm font-bold text-on-surface-variant">
                    Loading…
                  </td>
                </tr>
              )}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-10 py-10 text-sm font-bold text-on-surface-variant">
                    No transactions match this filter.
                  </td>
                </tr>
              )}
              {filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-surface-container-low/40 transition-all duration-300 group">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                        <span className="material-symbols-outlined text-primary !text-2xl">
                          {iconForCategory(tx.category)}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-black text-on-surface">{tx.title}</p>
                        <p className="text-xs font-medium text-on-surface-variant/50">ID #{tx.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <span
                      className={`px-4 py-1.5 rounded-full ${badgeClassForType(tx.type)} text-[10px] font-black uppercase tracking-widest`}
                    >
                      {tx.category || "—"}
                    </span>
                  </td>
                  <td className="px-10 py-6 text-xs font-bold text-on-surface-variant/60">
                    {new Date(tx.created_at).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td
                    className={`px-10 py-6 text-right font-black text-sm ${
                      tx.type === "income" ? "text-primary" : "text-on-surface"
                    }`}
                  >
                    {formatSignedUsd(tx.amount, tx.type)}
                  </td>
                  <td className="px-10 py-6 text-right">
                    <button
                      type="button"
                      onClick={() => void handleDelete(tx.id)}
                      className="rounded-xl px-3 py-2 text-xs font-black text-error/80 hover:bg-error/10"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-10 py-6 bg-surface-container-low/10 flex items-center justify-between border-t border-outline/5">
          <p className="text-xs font-bold text-on-surface-variant/40">
            {filtered.length} transaction{filtered.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>
    </div>
  );
}
