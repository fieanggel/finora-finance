import api, { getApiErrorMessage } from "./api";
import type { DashboardSummary } from "./types";

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  try {
    const { data } = await api.get<DashboardSummary>("/api/dashboard/summary");
    return data;
  } catch (e) {
    throw new Error(getApiErrorMessage(e));
  }
}
