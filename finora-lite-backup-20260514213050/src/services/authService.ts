import api, { getApiErrorMessage } from "./api";
import { clearAuth, setAuth, type StoredUser } from "@/lib/auth-storage";
import type { AuthResponse } from "./types";

export async function login(email: string, password: string) {
  try {
    const { data } = await api.post<AuthResponse>("/api/auth/login", { email, password });
    setAuth(data.token, data.user as StoredUser);
    return data;
  } catch (e) {
    throw new Error(getApiErrorMessage(e));
  }
}

export async function register(name: string, email: string, password: string) {
  try {
    const { data } = await api.post<AuthResponse>("/api/auth/register", {
      name,
      email,
      password,
    });
    setAuth(data.token, data.user as StoredUser);
    return data;
  } catch (e) {
    throw new Error(getApiErrorMessage(e));
  }
}

export function logout() {
  clearAuth();
}

export { getToken, getStoredUser, setAuth, clearAuth } from "@/lib/auth-storage";
