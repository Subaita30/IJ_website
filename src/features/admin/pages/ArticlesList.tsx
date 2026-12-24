
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  FileText,
  CalendarDays,
} from "lucide-react";

import { useAdminArticles } from "../hooks/useAdminArticles";

type StatusFilter = "all" | "published" | "draft";

export default function ArticlesList() {
  const { articles, isLoading, error, refreshArticles } =
    useAdminArticles();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("all");

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || article.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [articles, searchTerm, statusFilter]);

  return (
    <section className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#D2223E]">
            Content Management
          </p>
          <h1 className="mt-1 text-3xl font-bold text-[#223752]">
            Articles
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your published articles and drafts.
          </p>
        </div>

        <Link
          to="/admin/articles/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D2223E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b91e36]"
        >
          <Plus size={18} />
          Create Article
        </Link>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by article title or category..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#6e94c4]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as StatusFilter)
            }
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#6e94c4]"
          >
            <option value="all">All Articles</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center">
          <p className="text-sm text-gray-500">Loading articles...</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
          <p className="text-sm text-red-600">{error}</p>
          <button
            type="button"
            onClick={refreshArticles}
            className="mt-4 rounded-lg bg-[#223752] px-4 py-2 text-sm font-medium text-white"
          >
            Try Again
          </button>
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center">
          <FileText size={32} className="mx-auto text-gray-300" />
          <h2 className="mt-4 font-semibold text-[#223752]">
            No articles found
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Try another search or create your first article.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="border-b border-gray-100 bg-gray-50">
                <tr className="text-xs uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-4 font-semibold">Article</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Last Updated</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredArticles.map((article) => (
                  <tr key={article._id} className="hover:bg-gray-50/70">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-[#223752]">
                        {article.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        /{article.slug}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {article.category}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          article.status === "published"
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {article.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-500">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays size={15} />
                        {new Date(article.updatedAt).toLocaleDateString()}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <Link
                        to={`/admin/articles/${article._id}/edit`}
                        className="text-sm font-semibold text-[#D2223E] hover:underline"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-6 py-4 text-sm text-gray-500">
            Showing {filteredArticles.length} of {articles.length} articles
          </div>
        </div>
      )}
    </section>
  );
}
