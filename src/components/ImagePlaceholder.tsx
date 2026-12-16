"use client";

import Image from "next/image";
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
      className={`relative w-full overflow-hidden rounded-xl ${ratioClass}`}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={language === "en" ? labelEn ?? label : label}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ) : (
        <div className="image-placeholder flex h-full w-full flex-col items-center justify-center border-2 border-dashed border-gray-300 bg-gradient-to-br from-slate-100 to-slate-200 p-4 text-center">
          <p className="text-sm font-semibold text-gray-700">
            {language === "en" ? labelEn ?? label : label}
          </p>
        </div>
      )}
    </div>
  );
}