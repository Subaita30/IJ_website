
import type { ArticleContent as ArticleContentType } from "../types/article.types";

interface ArticleContentProps {
  content?: ArticleContentType;
}

export default function ArticleContent({
  content = [],
}: ArticleContentProps) {
  if (content.length === 0) return null;

  return (
    <div className="article-content space-y-8">
      {content.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p
                key={index}
                className="text-base leading-8 text-[#526174] sm:text-lg sm:leading-9"
              >
                {block.text}
              </p>
            );

          case "heading":
            return block.level === 2 ? (
              <h2
                key={index}
                className="pt-5 text-2xl font-bold leading-tight text-[#223752] sm:text-3xl"
              >
                {block.text}
              </h2>
            ) : (
              <h3
                key={index}
                className="pt-3 text-xl font-bold leading-tight text-[#223752] sm:text-2xl"
              >
                {block.text}
              </h3>
            );

          case "image":
            return (
              <figure key={index} className="my-10">
                <img
                  src={block.url}
                  alt={block.alt}
                  loading="lazy"
                  className="h-auto w-full rounded-2xl object-cover shadow-lg"
                />

                {block.caption && (
                  <figcaption className="mt-3 text-center text-sm leading-6 text-[#64748B]">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "quote":
            return (
              <blockquote
                key={index}
                className="my-10 border-l-4 border-[#D2223E] bg-[#EAF0F7]/60 px-6 py-7 sm:px-9"
              >
                <p className="text-xl font-medium italic leading-relaxed text-[#223752] sm:text-2xl">
                  "{block.text}"
                </p>

                {block.attribution && (
                  <footer className="mt-5 text-sm font-semibold text-[#D2223E]">
                    — {block.attribution}
                  </footer>
                )}
              </blockquote>
            );

          case "list": {
            const ListTag = block.style === "numbered" ? "ol" : "ul";

            return (
              <ListTag
                key={index}
                className={`space-y-3 pl-6 text-base leading-8 text-[#526174] sm:text-lg ${
                  block.style === "numbered"
                    ? "list-decimal"
                    : "list-disc marker:text-[#D2223E]"
                }`}
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="pl-2">
                    {item}
                  </li>
                ))}
              </ListTag>
            );
          }

          case "youtube":
            return (
              <div
                key={index}
                className="my-10 aspect-video w-full overflow-hidden rounded-2xl bg-[#223752] shadow-lg"
              >
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${block.videoId}`}
                  title={`YouTube video ${index + 1}`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
