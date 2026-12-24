
export interface ParagraphBlock {
  type: "paragraph";
  text: string;
}

export interface HeadingBlock {
  type: "heading";
  text: string;
  level: 2 | 3;
}

export interface ImageBlock {
  type: "image";
  url: string;
  alt: string;
  caption?: string;
}

export interface QuoteBlock {
  type: "quote";
  text: string;
  attribution?: string;
}

export interface ListBlock {
  type: "list";
  style: "bullet" | "numbered";
  items: string[];
}

export interface YouTubeBlock {
  type: "youtube";
  videoId: string;
}

export type ArticleContentBlock =
  | ParagraphBlock
  | HeadingBlock
  | ImageBlock
  | QuoteBlock
  | ListBlock
  | YouTubeBlock;

export type ArticleContent = ArticleContentBlock[];

export interface Article {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  content?: ArticleContent;
  author: string;
  category: string;
  status: "draft" | "published";
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ArticlePayload {
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  content: ArticleContent;
  author?: string;
  category?: string;
  status?: "draft" | "published";
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface PaginatedArticleResponse {
  success: boolean;
  count: number;
  data: Article[];
  pagination: Pagination;
}
