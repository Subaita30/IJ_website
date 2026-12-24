
import { useState } from "react";
import { ArrowLeft, Save, Send, Upload, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import ContentBlockEditor from "../components/ContentBlockEditor";
import { createArticle } from "../services/admin.service";
import { uploadImage } from "../services/media.service";
import { useAdminAuth } from "../hooks/useAdminAuth";
import type {
  ArticleContentBlock,
  ArticlePayload,
} from "../../../types/article.types";

export default function CreateArticle() {
  const navigate = useNavigate();
  const { token } = useAdminAuth();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [excerpt, setExcerpt] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [author, setAuthor] = useState("Imtiaj Jehad");
  const [category, setCategory] = useState("General");

  const [content, setContent] = useState<ArticleContentBlock[]>([
    {
      type: "heading",
      text: "",
      level: 2,
    },
    {
      type: "paragraph",
      text: "",
    },
  ]);

  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const [coverUploadError, setCoverUploadError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateSlug = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const handleTitleChange = (value: string) => {
    setTitle(value);

    if (!slugManuallyEdited) {
      setSlug(generateSlug(value));
    }
  };

  const handleSlugChange = (value: string) => {
    setSlugManuallyEdited(true);
    setSlug(generateSlug(value));
  };

  const handleCoverImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    setCoverUploadError(null);

    if (!token) {
      setCoverUploadError(
        "Your admin session has expired. Please log in again.",
      );
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setCoverUploadError(
        "Unsupported image format. Please use JPEG, PNG, WEBP, or GIF.",
      );
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setCoverUploadError("Image size must be 5MB or smaller.");
      return;
    }

    try {
      setIsUploadingCover(true);

      const uploadedImage = await uploadImage(file, token);

      setCoverImage(uploadedImage.url);
    } catch (err) {
      setCoverUploadError(
        err instanceof Error
          ? err.message
          : "Unable to upload the cover image.",
      );
    } finally {
      setIsUploadingCover(false);
    }
  };

  const handleSubmit = async (status: "draft" | "published") => {
    setError(null);

    if (!token) {
      setError("Your admin session has expired. Please log in again.");
      return;
    }

    if (isUploadingCover) {
      setError("Please wait until the cover image finishes uploading.");
      return;
    }

    const hasHeading = content.some(
      (block) =>
        block.type === "heading" && block.text.trim().length > 0,
    );

    const hasContent = content.some((block) => {
      switch (block.type) {
        case "paragraph":
        case "heading":
        case "quote":
          return block.text.trim().length > 0;

        case "image":
          return block.url.trim().length > 0 && block.alt.trim().length > 0;

        case "list":
          return block.items.some((item) => item.trim().length > 0);

        case "youtube":
          return block.videoId.trim().length > 0;
      }
    });

    if (title.trim().length < 3) {
      setError(
        "Article title is required and must contain at least 3 characters.",
      );
      return;
    }

    if (slug.trim().length < 3) {
      setError(
        "Article slug is required and must contain at least 3 characters.",
      );
      return;
    }

    if (excerpt.trim().length < 10) {
      setError(
        "Short description is required and must contain at least 10 characters.",
      );
      return;
    }

    if (!hasHeading) {
      setError(
        "At least one Heading block is required. Please enter your article heading in the Article Content section.",
      );
      return;
    }

    if (!hasContent) {
      setError("Please add some article content before saving.");
      return;
    }

    const payload: ArticlePayload = {
      title: title.trim(),
      slug: slug.trim(),
      excerpt: excerpt.trim(),
      coverImage: coverImage.trim(),
      author: author.trim(),
      category: category.trim(),
      status,
      content,
    };

    try {
      setIsSaving(true);

      await createArticle(payload, token);

      navigate("/admin/articles", {
        state: {
          message:
            status === "published"
              ? "Article published successfully."
              : "Draft saved successfully.",
        },
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create the article.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      {/* Page Header */}
      <div className="mb-8">
        <Link
          to="/admin/articles"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#D2223E]"
        >
          <ArrowLeft size={17} />
          Back to Articles
        </Link>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#D2223E]">
            Article Management
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#223752]">
            Create New Article
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Write and publish a new insight for your audience.
          </p>

          <p className="mt-3 text-sm text-gray-500">
            Fields marked with{" "}
            <span className="font-semibold text-[#D2223E]">*</span> are
            required.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Basic Information */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-lg font-semibold text-[#223752]">
            Basic Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Add the main details of your article.
          </p>

          <div className="mt-6 space-y-5">
            {/* Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#223752]">
                Article Title <span className="text-[#D2223E]">*</span>
                <span className="ml-2 text-xs font-medium text-[#D2223E]">
                  Required
                </span>
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Enter your article title"
                maxLength={200}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#D2223E] focus:ring-2 focus:ring-[#D2223E]/10"
              />
            </div>

            {/* Slug */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#223752]">
                Article Slug <span className="text-[#D2223E]">*</span>
                <span className="ml-2 text-xs font-medium text-[#D2223E]">
                  Required
                </span>
              </label>

              <input
                type="text"
                value={slug}
                onChange={(e) => handleSlugChange(e.target.value)}
                placeholder="article-url-slug"
                maxLength={220}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#D2223E] focus:ring-2 focus:ring-[#D2223E]/10"
              />

              <p className="mt-2 text-xs text-gray-400">
                URL: /insights/{slug || "your-article-slug"}
              </p>
            </div>

            {/* Excerpt */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#223752]">
                Short Description <span className="text-[#D2223E]">*</span>
                <span className="ml-2 text-xs font-medium text-[#D2223E]">
                  Required
                </span>
              </label>

              <textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Write a short introduction to your article..."
                rows={3}
                maxLength={500}
                required
                className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#D2223E] focus:ring-2 focus:ring-[#D2223E]/10"
              />

              <p className="mt-1 text-right text-xs text-gray-400">
                {excerpt.length}/500
              </p>
            </div>
          </div>
        </section>

        {/* Article Details */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-lg font-semibold text-[#223752]">
            Article Details
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#223752]">
                Author
                <span className="ml-2 text-xs font-medium text-gray-400">
                  Optional
                </span>
              </label>

              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                maxLength={100}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#D2223E]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#223752]">
                Category
                <span className="ml-2 text-xs font-medium text-gray-400">
                  Optional
                </span>
              </label>

              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                maxLength={100}
                placeholder="e.g. Marketing Strategy"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#D2223E]"
              />
            </div>
          </div>

          {/* Cover Image */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium text-[#223752]">
              Cover Image
              <span className="ml-2 text-xs font-medium text-gray-400">
                Optional
              </span>
            </label>

            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-5">
              <label className="flex cursor-pointer flex-col items-center justify-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#D2223E] shadow-sm">
                  <Upload size={21} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#223752]">
                    {isUploadingCover
                      ? "Uploading cover image..."
                      : "Click to upload a cover image"}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    JPEG, PNG, WEBP, or GIF · Maximum 5MB
                  </p>
                </div>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleCoverImageUpload}
                  disabled={isUploadingCover || isSaving}
                  className="sr-only"
                />
              </label>

              {isUploadingCover && (
                <p className="mt-4 text-center text-sm font-medium text-[#D2223E]">
                  Please wait while your image uploads...
                </p>
              )}

              {coverUploadError && (
                <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {coverUploadError}
                </p>
              )}

              {coverImage && (
                <div className="relative mt-5 overflow-hidden rounded-xl border border-gray-200 bg-white">
                  <img
                    src={coverImage}
                    alt="Article cover preview"
                    className="max-h-72 w-full object-contain"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setCoverImage("");
                      setCoverUploadError(null);
                    }}
                    disabled={isUploadingCover || isSaving}
                    aria-label="Remove cover image"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-md transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}
            </div>

            <div className="mt-4">
              <label className="mb-2 block text-xs font-medium text-gray-500">
                Or paste an image URL
              </label>

              <input
                type="url"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://example.com/image.jpg"
                disabled={isUploadingCover || isSaving}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#D2223E] disabled:bg-gray-100"
              />

              <p className="mt-2 text-xs text-gray-400">
                Use a secure HTTPS image URL. Cover image is optional.
              </p>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-lg font-semibold text-[#223752]">
            Article Content <span className="text-[#D2223E]">*</span>
            <span className="ml-2 text-xs font-medium text-[#D2223E]">
              Required
            </span>
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Build your article using different content blocks. You can add,
            edit, remove, and rearrange them.
          </p>

          <div className="mt-4 rounded-xl border border-red-100 bg-red-50/70 px-4 py-3">
            <p className="text-sm font-semibold text-[#223752]">
              Required: At least one Heading block
            </p>

            <p className="mt-1 text-xs leading-relaxed text-gray-600">
              Start your article with the Heading (H2) field below. You must
              enter at least one heading before saving or publishing.
            </p>
          </div>

          <div className="mt-6">
            <ContentBlockEditor
              blocks={content}
              onChange={setContent}
              token={token}
            />
          </div>
        </section>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            disabled={isSaving || isUploadingCover}
            onClick={() => handleSubmit("draft")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-[#223752] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />
            {isSaving ? "Saving..." : "Save as Draft"}
          </button>

          <button
            type="button"
            disabled={isSaving || isUploadingCover}
            onClick={() => handleSubmit("published")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D2223E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B91D35] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={17} />
            {isSaving ? "Processing..." : "Publish Article"}
          </button>
        </div>
      </div>
    </div>
  );
}
