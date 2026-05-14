import api, { getApiErrorMessage } from "./api";
import type { Transaction } from "./types";

export type TransactionInput = {
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
};

export async function fetchTransactions(): Promise<Transaction[]> {
  try {
    const { data } = await api.get<{ transactions: Transaction[] }>("/api/transactions");
    return data.transactions ?? [];
  } catch (e) {
    throw new Error(getApiErrorMessage(e));
  }
}

export async function createTransaction(body: TransactionInput): Promise<Transaction> {
  try {
    const { data } = await api.post<{ transaction: Transaction }>("/api/transactions", body);
    return data.transaction;
  } catch (e) {
    throw new Error(getApiErrorMessage(e));
  }
}

export async function updateTransaction(
  id: number,
  body: Partial<TransactionInput>,
): Promise<Transaction> {
  try {
    const { data } = await api.put<{ transaction: Transaction }>(`/api/transactions/${id}`, body);
    return data.transaction;
  } catch (e) {
    throw new Error(getApiErrorMessage(e));
  }
}

export async function deleteTransaction(id: number): Promise<void> {
  try {
    await api.delete(`/api/transactions/${id}`);
  } catch (e) {
    throw new Error(getApiErrorMessage(e));
  }
}
