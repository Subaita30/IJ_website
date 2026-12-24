
import { useState } from "react";
import type { ArticleContentBlock } from "../../../types/article.types";
import { uploadImage } from "../services/media.service";

interface ContentBlockEditorProps {
  blocks: ArticleContentBlock[];
  onChange: (blocks: ArticleContentBlock[]) => void;
  token: string | null;
}

type BlockType = ArticleContentBlock["type"];

export default function ContentBlockEditor({
  blocks,
  onChange,
  token,
}: ContentBlockEditorProps) {
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const addBlock = (type: BlockType) => {
    const blockTemplates: Record<BlockType, ArticleContentBlock> = {
      paragraph: { type: "paragraph", text: "" },
      heading: { type: "heading", text: "", level: 2 },
      image: { type: "image", url: "", alt: "", caption: "" },
      quote: { type: "quote", text: "", attribution: "" },
      list: { type: "list", style: "bullet", items: [""] },
      youtube: { type: "youtube", videoId: "" },
    };

    onChange([...blocks, blockTemplates[type]]);
  };

  const updateBlock = (
    index: number,
    updatedBlock: ArticleContentBlock
  ) => {
    onChange(
      blocks.map((block, i) => (i === index ? updatedBlock : block))
    );
  };

  const handleImageUpload = async (index: number, file?: File) => {
    if (!file) return;

    if (!token) {
      setUploadError("Your admin session has expired. Please log in again.");
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setUploadError("Please select a JPEG, PNG, WEBP, or GIF image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image size must not exceed 5MB.");
      return;
    }

    setUploadingIndex(index);
    setUploadError(null);

    try {
      const uploaded = await uploadImage(file, token);
      const currentBlock = blocks[index];

      if (currentBlock?.type === "image") {
        updateBlock(index, {
          ...currentBlock,
          url: uploaded.url,
        });
      }
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : "Image upload failed."
      );
    } finally {
      setUploadingIndex(null);
    }
  };

  const removeBlock = (index: number) => {
    onChange(blocks.filter((_, i) => i !== index));
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;

    if (nextIndex < 0 || nextIndex >= blocks.length) return;

    const updated = [...blocks];
    [updated[index], updated[nextIndex]] = [
      updated[nextIndex],
      updated[index],
    ];

    onChange(updated);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-[#D2223E] focus:ring-2 focus:ring-[#D2223E]/10";

  return (
    <div className="space-y-5">
      {blocks.map((block, index) => (
        <div
          key={index}
          className="rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D2223E]">
                Block {index + 1}
              </span>
              <h3 className="mt-1 font-semibold capitalize text-[#223752]">
                {block.type}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={index === 0 || uploadingIndex !== null}
                onClick={() => moveBlock(index, -1)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium disabled:opacity-40"
              >
                Move Up
              </button>

              <button
                type="button"
                disabled={
                  index === blocks.length - 1 || uploadingIndex !== null
                }
                onClick={() => moveBlock(index, 1)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium disabled:opacity-40"
              >
                Move Down
              </button>

              <button
                type="button"
                disabled={uploadingIndex !== null}
                onClick={() => removeBlock(index)}
                className="rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-40"
              >
                Remove
              </button>
            </div>
          </div>

          {block.type === "paragraph" && (
            <textarea
              value={block.text}
              onChange={(e) =>
                updateBlock(index, { ...block, text: e.target.value })
              }
              rows={5}
              placeholder="Write your paragraph..."
              className={inputClass}
            />
          )}

          {block.type === "heading" && (
            <div className="space-y-3">
              <select
                value={block.level}
                onChange={(e) =>
                  updateBlock(index, {
                    ...block,
                    level: Number(e.target.value) as 2 | 3,
                  })
                }
                className={inputClass}
              >
                <option value={2}>Heading 2</option>
                <option value={3}>Heading 3</option>
              </select>

              <input
                value={block.text}
                onChange={(e) =>
                  updateBlock(index, { ...block, text: e.target.value })
                }
                placeholder="Enter heading text"
                className={inputClass}
              />
            </div>
          )}

          {block.type === "image" && (
            <div className="space-y-3">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#223752]">
                  Upload Image
                </label>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  disabled={uploadingIndex !== null}
                  onChange={(e) => {
                    void handleImageUpload(index, e.target.files?.[0]);
                    e.target.value = "";
                  }}
                  className={inputClass}
                />

                {uploadingIndex === index && (
                  <p className="mt-2 text-sm text-[#6e94c4]">
                    Uploading image...
                  </p>
                )}
              </div>

              {block.url && (
                <div>
                  <p className="mb-2 text-xs font-medium text-gray-500">
                    Image Preview
                  </p>
                  <img
                    src={block.url}
                    alt={block.alt || "Article image preview"}
                    className="max-h-64 w-auto rounded-lg border border-gray-200 object-contain"
                  />
                </div>
              )}

              {uploadError && (
                <p className="text-sm text-red-600">{uploadError}</p>
              )}

              <div className="text-center text-xs text-gray-400">
                OR
              </div>

              <input
                value={block.url}
                onChange={(e) =>
                  updateBlock(index, { ...block, url: e.target.value })
                }
                placeholder="HTTPS image URL"
                className={inputClass}
              />

              <input
                value={block.alt}
                onChange={(e) =>
                  updateBlock(index, { ...block, alt: e.target.value })
                }
                placeholder="Image alt text (required)"
                className={inputClass}
              />

              <input
                value={block.caption ?? ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, caption: e.target.value })
                }
                placeholder="Image caption (optional)"
                className={inputClass}
              />
            </div>
          )}

          {block.type === "quote" && (
            <div className="space-y-3">
              <textarea
                value={block.text}
                onChange={(e) =>
                  updateBlock(index, { ...block, text: e.target.value })
                }
                rows={3}
                placeholder="Enter quotation"
                className={inputClass}
              />

              <input
                value={block.attribution ?? ""}
                onChange={(e) =>
                  updateBlock(index, {
                    ...block,
                    attribution: e.target.value,
                  })
                }
                placeholder="Attribution (optional)"
                className={inputClass}
              />
            </div>
          )}

          {block.type === "list" && (
            <div className="space-y-3">
              <select
                value={block.style}
                onChange={(e) =>
                  updateBlock(index, {
                    ...block,
                    style: e.target.value as "bullet" | "numbered",
                  })
                }
                className={inputClass}
              >
                <option value="bullet">Bullet List</option>
                <option value="numbered">Numbered List</option>
              </select>

              {block.items.map((item, itemIndex) => (
                <div key={itemIndex} className="flex gap-2">
                  <input
                    value={item}
                    onChange={(e) =>
                      updateBlock(index, {
                        ...block,
                        items: block.items.map((current, i) =>
                          i === itemIndex ? e.target.value : current
                        ),
                      })
                    }
                    placeholder={`List item ${itemIndex + 1}`}
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      updateBlock(index, {
                        ...block,
                        items: block.items.filter(
                          (_, i) => i !== itemIndex
                        ),
                      })
                    }
                    disabled={block.items.length === 1}
                    className="rounded-lg px-3 text-sm text-red-600 disabled:opacity-40"
                  >
                    Remove
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={() =>
                  updateBlock(index, {
                    ...block,
                    items: [...block.items, ""],
                  })
                }
                className="text-sm font-semibold text-[#D2223E]"
              >
                + Add List Item
              </button>
            </div>
          )}

          {block.type === "youtube" && (
            <div>
              <input
                value={block.videoId}
                onChange={(e) =>
                  updateBlock(index, {
                    ...block,
                    videoId: e.target.value,
                  })
                }
                maxLength={11}
                placeholder="YouTube video ID (11 characters)"
                className={inputClass}
              />

              <p className="mt-2 text-xs text-gray-400">
                Enter the video ID, not the complete YouTube URL.
              </p>
            </div>
          )}
        </div>
      ))}

      {blocks.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center">
          <p className="text-sm text-gray-500">
            No content blocks yet. Add your first block below.
          </p>
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <p className="mb-3 text-sm font-semibold text-[#223752]">
          Add Content Block
        </p>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ["paragraph", "Paragraph"],
              ["heading", "Heading"],
              ["image", "Image"],
              ["quote", "Quote"],
              ["list", "List"],
              ["youtube", "YouTube"],
            ] as const
          ).map(([type, label]) => (
            <button
              key={type}
              type="button"
              disabled={uploadingIndex !== null}
              onClick={() => addBlock(type)}
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-[#223752] transition hover:border-[#D2223E] hover:text-[#D2223E] disabled:opacity-40"
            >
              + {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
