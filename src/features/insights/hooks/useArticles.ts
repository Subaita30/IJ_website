
import { useEffect, useState } from "react";

import {
  getPublishedArticles,
  type GetArticlesParams,
} from "../services/insight.service";

import type {
  Article,
  Pagination,
} from "../../../types/article.types";

export function useArticles(params: GetArticlesParams = {}) {
  const {
    page = 1,
    limit = 9,
    search = "",
    category = "",
    sort = "newest",
  } = params;

  const [articles, setArticles] = useState<Article[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchArticles() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getPublishedArticles({
          page,
          limit,
          search,
          category,
          sort,
        });

        if (cancelled) return;

        setArticles(response.data);
        setPagination(response.pagination);
      } catch (err) {
        if (cancelled) return;

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load articles. Please try again."
        );
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchArticles();

    return () => {
      cancelled = true;
    };
  }, [page, limit, search, category, sort]);

  return {
    articles,
    pagination,
    isLoading,
    error,
  };
}
