
import type { Admin } from "../types/admin.types";

const AUTH_STORAGE_KEY = "ij_admin_auth";

interface StoredAuth {
  token: string;
  admin: Admin;
}

// Save the authenticated admin session
export function saveAuth(token: string, admin: Admin): void {
  const auth: StoredAuth = { token, admin };

  sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
}

// Get the stored authentication session
export function getAuth(): StoredAuth | null {
  const storedAuth = sessionStorage.getItem(AUTH_STORAGE_KEY);

  if (!storedAuth) {
    return null;
  }

  try {
    const auth = JSON.parse(storedAuth) as StoredAuth;

    if (!auth.token || !auth.admin) {
      clearAuth();
      return null;
    }

    return auth;
  } catch {
    clearAuth();
    return null;
  }
}

// Get the admin JWT
export function getAuthToken(): string | null {
  return getAuth()?.token ?? null;
}

// Get the logged-in admin
export function getCurrentAdmin(): Admin | null {
  return getAuth()?.admin ?? null;
}

// Check whether an admin session exists
export function isAuthenticated(): boolean {
  return getAuth() !== null;
}

// Clear the admin session
export function clearAuth(): void {
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
}
