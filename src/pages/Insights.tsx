
import { useState } from "react";
import { Search, ArrowUpDown } from "lucide-react";

import Container from "../components/Container";
import Footer from "../components/Footer";
import InsightsCard from "../components/InsightsCard";
import { useArticles } from "../features/insights/hooks/useArticles";

export default function Insights() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<
    "newest" | "oldest" | "title-asc" | "title-desc" | "updated"
  >("newest");
  const [page, setPage] = useState(1);

  const { articles, pagination, isLoading, error } = useArticles({
    page,
    limit: 9,
    search,
    category,
    sort,
  });

  const categories = Array.from(
    new Set(articles.map((article) => article.category).filter(Boolean))
  );

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleCategory = (value: string) => {
    setCategory(value);
    setPage(1);
  };

  const handleSort = (
    value: "newest" | "oldest" | "title-asc" | "title-desc" | "updated"
  ) => {
    setSort(value);
    setPage(1);
  };

  return (
    <main className="relative overflow-hidden bg-[#F9FAFB] text-[#223752]">
      {/* HERO SECTION */}
      <section className="relative isolate mt-5 overflow-hidden bg-gradient-to-br from-[#EAF0F7] via-[#F9FAFB] to-[#F8E9EC] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
        <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[400px] w-[650px] -translate-x-1/2 rounded-full bg-[#223752]/10 blur-[120px]" />

        <div className="pointer-events-none absolute bottom-[-180px] right-[-5%] -z-10 h-[400px] w-[400px] rounded-full bg-[#D2223E]/15 blur-[120px]" />

        <div className="relative mx-auto flex max-w-[1440px] flex-col items-center text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#D2223E] sm:text-sm">
            Ideas · Insights · Perspectives
          </p>

          <h1 className="max-w-5xl text-4xl font-black leading-[1.12] tracking-tight text-[#223752] sm:text-6xl lg:text-7xl">
            Thoughts That
            <br />
            <span className="text-[#D2223E]">Move Business Forward.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-[#526174] sm:text-base sm:leading-8 lg:text-lg">
            Explore ideas, practical perspectives, and lessons on marketing,
            creativity, business growth, and building meaningful brands.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 border-t border-[#223752]/15 pt-7">
            <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#526174] sm:text-xs">
              Marketing Strategy
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#526174] sm:text-xs">
              Creative Thinking
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#526174] sm:text-xs">
              Business Growth
            </span>
          </div>
        </div>
      </section>

      {/* ARTICLES SECTION */}
      <Container className="py-5 lg:py-8">
        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D2223E]">
                The Knowledge Journal
              </p>

              <h2 className="text-3xl font-black text-[#223752] sm:text-4xl lg:text-5xl">
                Latest <span className="text-[#D2223E]">Insights.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
                Ideas and experiences to help you think differently and make
                better business decisions.
              </p>
            </div>

            {pagination && (
              <p className="text-sm text-[#64748B]">
                {pagination.total}{" "}
                {pagination.total === 1 ? "article" : "articles"} published
              </p>
            )}
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="mb-10 grid grid-cols-1 gap-4 rounded-2xl border border-[#223752]/10 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-[1fr_220px_220px]">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => handleSearch(event.target.value)}
                placeholder="Search articles..."
                className="h-12 w-full rounded-xl border border-[#223752]/10 bg-[#F9FAFB] pl-11 pr-4 text-sm text-[#223752] outline-none transition focus:border-[#D2223E]"
              />
            </div>

            <select
              value={category}
              onChange={(event) => handleCategory(event.target.value)}
              className="h-12 rounded-xl border border-[#223752]/10 bg-[#F9FAFB] px-4 text-sm text-[#526174] outline-none transition focus:border-[#D2223E]"
            >
              <option value="">All Categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <div className="relative">
              <ArrowUpDown
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]"
              />

              <select
                value={sort}
                onChange={(event) =>
                  handleSort(
                    event.target.value as
                      | "newest"
                      | "oldest"
                      | "title-asc"
                      | "title-desc"
                      | "updated"
                  )
                }
                className="h-12 w-full rounded-xl border border-[#223752]/10 bg-[#F9FAFB] pl-10 pr-4 text-sm text-[#526174] outline-none transition focus:border-[#D2223E]"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title-asc">Title: A to Z</option>
                <option value="title-desc">Title: Z to A</option>
                <option value="updated">Recently Updated</option>
              </select>
            </div>
          </div>

          {/* LOADING STATE */}
          {isLoading && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-[#223752]/10 bg-white"
                >
                  <div className="aspect-[16/10] animate-pulse bg-[#E2E8F0]" />
                  <div className="space-y-4 p-6">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-[#E2E8F0]" />
                    <div className="h-6 w-4/5 animate-pulse rounded bg-[#E2E8F0]" />
                    <div className="h-4 w-full animate-pulse rounded bg-[#E2E8F0]" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-[#E2E8F0]" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ERROR STATE */}
          {!isLoading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
              <h3 className="text-xl font-bold text-[#223752]">
                Unable to load insights
              </h3>
              <p className="mt-3 text-sm text-[#64748B]">{error}</p>
              <button
                onClick={() => setPage((current) => current)}
                className="mt-6 rounded-full bg-[#D2223E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#223752]"
              >
                Try Again
              </button>
            </div>
          )}

          {/* ARTICLE GRID */}
          {!isLoading && !error && articles.length > 0 && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <InsightsCard key={article._id} article={article} />
              ))}
            </div>
          )}

          {/* EMPTY STATE */}
          {!isLoading && !error && articles.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#223752]/20 bg-white px-6 py-16 text-center">
              <h3 className="text-xl font-bold text-[#223752]">
                No articles found
              </h3>
              <p className="mt-3 text-sm text-[#64748B]">
                Try another search term or category.
              </p>
              <button
                onClick={() => {
                  handleSearch("");
                  handleCategory("");
                }}
                className="mt-6 rounded-full bg-[#223752] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#D2223E]"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* PAGINATION */}
          {!isLoading && !error && pagination && pagination.totalPages > 1 && (
            <div className="mt-14 flex items-center justify-center gap-5">
              <button
                disabled={!pagination.hasPreviousPage}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="rounded-full border border-[#223752]/20 px-5 py-3 text-sm font-semibold text-[#223752] transition hover:border-[#D2223E] hover:text-[#D2223E] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm font-medium text-[#64748B]">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                disabled={!pagination.hasNextPage}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-full border border-[#223752]/20 px-5 py-3 text-sm font-semibold text-[#223752] transition hover:border-[#D2223E] hover:text-[#D2223E] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </section>
      </Container>

      <Footer />
    </main>
  );
}
