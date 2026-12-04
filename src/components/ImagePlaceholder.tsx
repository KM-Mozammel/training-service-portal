"use client";

import { useSitePreferences } from "@/components/SitePreferencesProvider";

interface ImagePlaceholderProps {
  label: string;
  labelEn?: string;
  aspectRatio?: "video" | "square" | "wide";
  imageSrc?: string;
}

export default function ImagePlaceholder({
  label,
  labelEn,
  aspectRatio = "video",
  imageSrc,
}: ImagePlaceholderProps) {
  const { language } = useSitePreferences();
  const ratioClass =
    aspectRatio === "square"
      ? "aspect-square"
      : aspectRatio === "wide"
        ? "aspect-[21/9]"
        : "aspect-video";

  return (
    <div
      className={`image-placeholder relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-300 bg-gradient-to-br from-slate-100 to-slate-200 p-4 text-center ${ratioClass}`}
    >
      <div className="rounded-full bg-white/80 p-3 text-gray-500 shadow-sm">
        <svg
          aria-hidden="true"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>
      <p className="mt-2 text-xs font-semibold text-gray-700 sm:text-sm">
        {language === "en" ? labelEn ?? label : label}
      </p>
      {imageSrc && (
        <span className="mt-1 rounded bg-white/70 px-2 py-0.5 font-mono text-[11px] text-gray-500">
          {language === "en" ? "Target:" : "ছবির পাথ:"} {imageSrc}
        </span>
      )}
    </div>
  );
}
