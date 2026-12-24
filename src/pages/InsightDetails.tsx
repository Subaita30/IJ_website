
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, UserRound } from "lucide-react";

import Footer from "../components/Footer";
import ArticleContent from "../components/ArticleContent";
import { getPublishedArticleBySlug } from "../features/insights/services/insight.service";
import type { Article } from "../types/article.types";

export default function InsightDetails() {
  const { slug } = useParams<{ slug: string }>();

  const [article, setArticle] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchArticle() {
      if (!slug) {
        setError("Article not found.");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const data = await getPublishedArticleBySlug(slug);

        if (!cancelled) {
          setArticle(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load this article. Please try again."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchArticle();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const formattedDate = article?.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  if (isLoading) {
    return (
      <>
        <main className="flex min-h-[65vh] items-center justify-center bg-[#F9FAFB] px-5">
          <p className="text-lg font-medium text-[#526174]">
            Loading article...
          </p>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !article) {
    return (
      <>
        <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#F9FAFB] px-5 text-center">
          <h1 className="text-3xl font-bold text-[#223752]">
            Article Not Found
          </h1>
          <p className="mt-4 max-w-lg text-[#64748B]">
            {error || "This article may have been removed or is unavailable."}
          </p>
          <Link
            to="/insights"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D2223E] px-6 py-3 font-semibold text-white transition hover:bg-[#b91d35]"
          >
            <ArrowLeft size={18} />
            Back to Insights
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="min-h-screen bg-[#F9FAFB]">
        {/* Article Hero */}
        <section className="bg-gradient-to-br from-[#EAF0F7] via-[#F9FAFB] to-[#F8E9EC] px-5 pb-14 pt-28 sm:px-8 sm:pb-20 sm:pt-36">
          <div className="mx-auto max-w-4xl">
            <Link
              to="/insights"
              className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#526174] transition hover:text-[#D2223E]"
            >
              <ArrowLeft size={17} />
              Back to Insights
            </Link>

            <span className="inline-block rounded-full bg-[#D2223E]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#D2223E]">
              {article.category}
            </span>

            <h1 className="mt-6 text-3xl font-bold leading-tight text-[#223752] sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>

            <p className="mt-6 text-base leading-8 text-[#526174] sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#64748B]">
              <span className="inline-flex items-center gap-2">
                <UserRound size={17} />
                {article.author}
              </span>

              {formattedDate && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={17} />
                  {formattedDate}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Cover Image */}
        {article.coverImage && (
          <section className="px-5 sm:px-8">
            <div className="mx-auto -mt-2 max-w-5xl">
              <img
                src={article.coverImage}
                alt={article.title}
                className="max-h-[560px] w-full rounded-2xl object-cover shadow-xl sm:rounded-3xl"
              />
            </div>
          </section>
        )}

        {/* Article Body */}
        <section className="px-5 py-14 sm:px-8 sm:py-20">
          <article className="mx-auto max-w-3xl">
            <ArticleContent content={article.content} />
          </article>
        </section>

        {/* Back Link */}
        <section className="px-5 pb-20 text-center sm:px-8">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 rounded-full border border-[#223752]/20 px-7 py-3 font-semibold text-[#223752] transition hover:border-[#D2223E] hover:bg-[#D2223E] hover:text-white"
          >
            <ArrowLeft size={18} />
            Explore More Insights
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
