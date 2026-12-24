
import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays } from "lucide-react";

import type { Article } from "../types/article.types";

interface InsightsCardProps {
  article: Article;
}

export default function InsightsCard({ article }: InsightsCardProps) {
  const date = article.publishedAt || article.createdAt;

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#223752]/10 bg-white shadow-[0_8px_30px_rgba(34,55,82,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(34,55,82,0.12)]">
      {/* COVER IMAGE */}
      <Link
        to={`/insights/${article.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#EAF0F7]"
      >
        {article.coverImage ? (
          <img
            src={article.coverImage}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#EAF0F7] to-[#F8E9EC]">
            <span className="text-5xl font-black text-[#223752]/15">
              IJ.
            </span>
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#D2223E] shadow-sm">
          {article.category}
        </span>
      </Link>

      {/* ARTICLE DETAILS */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2 text-xs text-[#64748B]">
          <CalendarDays size={14} />
          <span>{formattedDate}</span>
        </div>

        <h2 className="text-xl font-bold leading-snug text-[#223752] transition-colors duration-300 group-hover:text-[#D2223E] sm:text-2xl">
          <Link to={`/insights/${article.slug}`}>
            {article.title}
          </Link>
        </h2>

        <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#64748B]">
          {article.excerpt}
        </p>

        <div className="mt-auto pt-6">
          <Link
            to={`/insights/${article.slug}`}
            className="group/link inline-flex items-center gap-2 text-sm font-bold text-[#D2223E] transition-colors hover:text-[#223752]"
          >
            Read Article
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
