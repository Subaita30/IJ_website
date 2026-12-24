
import { apiRequest } from "../../../services/api";
import type {
  AdminLoginPayload,
  AdminLoginResponse,
} from "../../../types/admin.types";
import type {
  Article,
  ArticlePayload,
  ApiResponse,
} from "../../../types/article.types";

// Admin login
export async function loginAdmin(
  credentials: AdminLoginPayload
): Promise<AdminLoginResponse> {
  return apiRequest<AdminLoginResponse>("/admin/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

// Admin article list response
export interface AdminArticlesResponse {
  success: boolean;
  count: number;
  data: Article[];
}

// Get all articles, including drafts
export async function getAdminArticles(
  token: string
): Promise<AdminArticlesResponse> {
  return apiRequest<AdminArticlesResponse>("/articles/admin/all", {
    method: "GET",
    token,
  });
}

// Create an article
export async function createArticle(
  payload: ArticlePayload,
  token: string
): Promise<Article> {
  const response = await apiRequest<ApiResponse<Article>>("/articles", {
    method: "POST",
    body: JSON.stringify(payload),
    token,
  });

  return response.data;
}

// Update an article
export async function updateArticle(
  id: string,
  payload: Partial<ArticlePayload>,
  token: string
): Promise<Article> {
  const response = await apiRequest<ApiResponse<Article>>(
    `/articles/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
      token,
    }
  );

  return response.data;
}

// Delete an article
export async function deleteArticle(
  id: string,
  token: string
): Promise<void> {
  await apiRequest<ApiResponse<null>>(
    `/articles/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      token,
    }
  );
}

export async function getAdminArticleById(
  id: string,
  token: string
): Promise<Article> {
  const response = await apiRequest<ApiResponse<Article>>(
    `/articles/admin/${encodeURIComponent(id)}`,
    {
      method: "GET",
      token,
    }
  );

  return response.data;
}