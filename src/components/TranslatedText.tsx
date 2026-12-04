"use client";

import { useSitePreferences } from "@/components/SitePreferencesProvider";

export default function TranslatedText({
  bn,
  en,
}: {
  bn: string;
  en: string;
}) {
  const { language } = useSitePreferences();
  return language === "en" ? en : bn;
}
