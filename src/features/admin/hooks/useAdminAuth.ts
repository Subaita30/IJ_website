
import { useCallback, useState } from "react";

import type {
  Admin,
  AdminLoginPayload,
} from "../../../types/admin.types";

import {
  clearAuth,
  getAuth,
  saveAuth,
} from "../../../services/auth.service";

import { loginAdmin } from "../services/admin.service";

export function useAdminAuth() {
  const [auth, setAuth] = useState(() => getAuth());
  const [isLoading, setIsLoading] = useState(false);

  // Log in using the backend API
  const login = useCallback(
    async (credentials: AdminLoginPayload): Promise<Admin> => {
      setIsLoading(true);

      try {
        const response = await loginAdmin(credentials);

        if (!response.success) {
          throw new Error(response.message || "Login failed");
        }

        const { token, admin } = response.data;

        saveAuth(token, admin);
        setAuth({ token, admin });

        return admin;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Log out and clear the stored session
  const logout = useCallback(() => {
    clearAuth();
    setAuth(null);
  }, []);

  return {
    admin: auth?.admin ?? null,
    token: auth?.token ?? null,
    isAuthenticated: Boolean(auth?.token),
    isLoading,
    login,
    logout,
  };
}
