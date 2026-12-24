import { Link } from "react-router-dom";
import {
  FileText,
  FileCheck,
  FilePenLine,
  Plus,
  ArrowRight,
  RefreshCw,
} from "lucide-react";

import { useAdminArticles } from "../hooks/useAdminArticles";

export default function Dashboard() {
  const {
    articles,
    isLoading,
    error,
    refreshArticles,
  } = useAdminArticles();

  const totalArticles = articles.length;

  const publishedArticles = articles.filter(
    (article) => article.status === "published"
  ).length;

  const draftArticles = articles.filter(
    (article) => article.status === "draft"
  ).length;

  const recentArticles = [...articles]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() -
        new Date(a.updatedAt).getTime()
    )
    .slice(0, 5);

  const stats = [
    {
      label: "Total Articles",
      value: totalArticles,
      icon: FileText,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Published",
      value: publishedArticles,
      icon: FileCheck,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Drafts",
      value: draftArticles,
      icon: FilePenLine,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#D2223E]">
            CONTENT MANAGEMENT
          </p>
          <h1 className="mt-2 text-2xl font-bold text-[#223752] sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your Insights articles and monitor their publishing status.
          </p>
        </div>

        <Link
          to="/admin/articles/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D2223E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b91d35]"
        >
          <Plus size={18} />
          Create Article
        </Link>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
          Loading dashboard data...
        </div>
      )}

      {/* Error */}
      {!isLoading && error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <p className="font-medium text-red-700">
            Unable to load dashboard data.
          </p>
          <p className="mt-1 text-sm text-red-600">{error}</p>

          <button
            type="button"
            onClick={() => void refreshArticles()}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:underline"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      )}

      {/* Dashboard content */}
      {!isLoading && !error && (
        <>
          {/* Statistics */}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-500">
                      {stat.label}
                    </p>

                    <div className={`rounded-lg p-3 ${stat.color}`}>
                      <Icon size={21} />
                    </div>
                  </div>

                  <p className="mt-5 text-3xl font-bold text-[#223752]">
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Recent articles */}
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-[#223752]">
                  Recently Updated Articles
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Your latest article updates.
                </p>
              </div>

              <Link
                to="/admin/articles"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#D2223E] hover:underline"
              >
                View All Articles
                <ArrowRight size={16} />
              </Link>
            </div>

            {recentArticles.length === 0 ? (
              <div className="p-10 text-center">
                <FileText
                  size={32}
                  className="mx-auto text-gray-300"
                />
                <p className="mt-3 font-medium text-[#223752]">
                  No articles yet
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Create your first article to get started.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {recentArticles.map((article) => (
                  <div
                    key={article._id}
                    className="flex flex-col justify-between gap-3 px-6 py-5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-[#223752]">
                        {article.title}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Updated{" "}
                        {new Date(article.updatedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          article.status === "published"
                            ? "bg-green-50 text-green-700"
                            : "bg-orange-50 text-orange-700"
                        }`}
                      >
                        {article.status === "published"
                          ? "Published"
                          : "Draft"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}