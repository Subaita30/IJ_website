import { useCallback, useEffect, useState } from "react";

import type { Article } from "../../../types/article.types";
import { getAdminArticles } from "../services/admin.service";
import { useAdminAuth } from "./useAdminAuth";

export function useAdminArticles() {
  const { token } = useAdminAuth();

  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshArticles = useCallback(async () => {
    if (!token) {
      setArticles([]);
      setError("Admin authentication is required.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await getAdminArticles(token);

      if (!response.success) {
        throw new Error("Unable to load articles.");
      }

      setArticles(response.data ?? []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading articles."
      );
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    let cancelled = false;

    // Defer state updates until after the effect has completed.
    Promise.resolve()
      .then(async () => {
        if (!token) {
          throw new Error("Admin authentication is required.");
        }

        setIsLoading(true);
        setError(null);

        return getAdminArticles(token);
      })
      .then((response) => {
        if (!response.success) {
          throw new Error("Unable to load articles.");
        }

        if (!cancelled) {
          setArticles(response.data ?? []);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading articles."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  return {
    articles,
    isLoading,
    error,
    refreshArticles,
  };
}