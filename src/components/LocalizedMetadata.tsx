"use client";

import { useEffect } from "react";
import { useSitePreferences } from "@/components/SitePreferencesProvider";

interface LocalizedMetadataProps {
  bnTitle: string;
  enTitle: string;
  bnDescription: string;
  enDescription: string;
}

export default function LocalizedMetadata({
  bnTitle,
  enTitle,
  bnDescription,
  enDescription,
}: LocalizedMetadataProps) {
  const { language } = useSitePreferences();

  useEffect(() => {
    const title = language === "en" ? enTitle : bnTitle;
    const description = language === "en" ? enDescription : bnDescription;

    const updateMetadata = () => {
      if (document.title !== title) {
        document.title = title;
      }

      const descriptionTag = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]',
      );
      if (descriptionTag && descriptionTag.content !== description) {
        descriptionTag.content = description;
      }

      const openGraphTitle = document.querySelector<HTMLMetaElement>(
        'meta[property="og:title"]',
      );
      if (openGraphTitle && openGraphTitle.content !== title) {
        openGraphTitle.content = title;
      }

      const openGraphDescription = document.querySelector<HTMLMetaElement>(
        'meta[property="og:description"]',
      );
      if (openGraphDescription && openGraphDescription.content !== description) {
        openGraphDescription.content = description;
      }
    };

    updateMetadata();
    const observer = new MutationObserver(updateMetadata);
    observer.observe(document.head, {
      attributes: true,
      childList: true,
      characterData: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [bnDescription, bnTitle, enDescription, enTitle, language]);

  return null;
}
