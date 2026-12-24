
import { apiRequest } from "../../../services/api";
import type {
  Article,
  PaginatedArticleResponse,
  ApiResponse,
} from "../../../types/article.types";

export interface GetArticlesParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  sort?: "newest" | "oldest" | "title-asc" | "title-desc" | "updated";
}

// Get published articles with pagination, search and filters
export async function getPublishedArticles(
  params: GetArticlesParams = {}
): Promise<PaginatedArticleResponse> {
  const query = new URLSearchParams();

  if (params.page !== undefined) query.set("page", String(params.page));
  if (params.limit !== undefined) query.set("limit", String(params.limit));
  if (params.search) query.set("search", params.search);
  if (params.category) query.set("category", params.category);
  if (params.sort) query.set("sort", params.sort);

  const queryString = query.toString();
  const endpoint = queryString
    ? `/articles?${queryString}`
    : "/articles";

  return apiRequest<PaginatedArticleResponse>(endpoint);
}

// Get one published article by its slug
export async function getPublishedArticleBySlug(
  slug: string
): Promise<Article> {
  const response = await apiRequest<ApiResponse<Article>>(
    `/articles/${encodeURIComponent(slug)}`
  );

  return response.data;
}
