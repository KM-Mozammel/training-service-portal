"use client";

import Link from "next/link";
import { useSitePreferences } from "@/components/SitePreferencesProvider";
import TranslatedText from "@/components/TranslatedText";

interface NavbarProps {
  brandName: string;
}

export default function Navbar({ brandName }: NavbarProps) {
  const { language, setLanguage, theme, setTheme } = useSitePreferences();
  const isEnglish = language === "en";

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-3.5 md:flex md:justify-between">
        <Link href="/" className="text-base font-bold text-gray-900 sm:text-lg">
          {brandName}
        </Link>

        <nav className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-gray-700 sm:text-sm md:order-2 md:flex-1 md:justify-center md:gap-5">
          <Link href="/" className="hover:text-blue-600">
            <TranslatedText bn="হোম" en="Home" />
          </Link>
          <Link href="/courses" className="hover:text-blue-600">
            <TranslatedText bn="কোর্স ও সার্ভিস" en="Courses & Services" />
          </Link>
          <Link href="/about" className="hover:text-blue-600">
            <TranslatedText bn="আমাদের সম্পর্কে" en="About Us" />
          </Link>
          <Link href="/inquiry" className="hover:text-blue-600">
            <TranslatedText bn="ভর্তি / ইনকোয়ারি" en="Admission / Inquiry" />
          </Link>
          <Link href="/contact" className="hover:text-blue-600">
            <TranslatedText bn="যোগাযোগ" en="Contact" />
          </Link>
        </nav>

        <div className="flex items-center gap-2 justify-self-end md:order-3">
          <div
            aria-label={isEnglish ? "Language" : "ভাষা"}
            className="flex rounded-lg border border-gray-200 p-0.5"
            role="group"
          >
            <button
              aria-pressed={language === "bn"}
              className={`rounded-md px-2 py-1.5 text-xs font-semibold ${
                language === "bn"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => setLanguage("bn")}
              type="button"
            >
              BN
            </button>
            <button
              aria-pressed={language === "en"}
              className={`rounded-md px-2 py-1.5 text-xs font-semibold ${
                language === "en"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => setLanguage("en")}
              type="button"
            >
              EN
            </button>
          </div>
          <button
            aria-label={
              theme === "dark"
                ? isEnglish
                  ? "Switch to light theme"
                  : "লাইট থিম চালু করুন"
                : isEnglish
                  ? "Switch to dark theme"
                  : "ডার্ক থিম চালু করুন"
            }
            className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            type="button"
          >
            {theme === "dark" ? (
              <TranslatedText bn="লাইট" en="Light" />
            ) : (
              <TranslatedText bn="ডার্ক" en="Dark" />
            )}
          </button>
          <Link
            href="/inquiry"
            className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 sm:text-sm"
          >
            <TranslatedText bn="ইনকোয়ারি করুন" en="Make an Inquiry" />
          </Link>
        </div>
      </div>
    </header>
  );
}