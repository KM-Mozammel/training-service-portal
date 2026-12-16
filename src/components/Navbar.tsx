"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSitePreferences } from "@/components/SitePreferencesProvider";
import TranslatedText from "@/components/TranslatedText";
import Image from "next/image";
interface NavbarProps {
  brandName: string;
}

const navigationLinks = [
  { href: "/", bn: "হোম", en: "Home" },
  { href: "/courses", bn: "কোর্স ও সার্ভিস", en: "Courses & Services" },
  { href: "/about", bn: "আমাদের সম্পর্কে", en: "About Us" },
  { href: "/inquiry", bn: "ভর্তি / ইনকোয়ারি", en: "Admission / Inquiry" },
  { href: "/contact", bn: "যোগাযোগ", en: "Contact" },
];

export default function Navbar({ brandName }: NavbarProps) {
  const { language, setLanguage, theme, setTheme } = useSitePreferences();
  const isEnglish = language === "en";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const closeMenuOnScrollGesture = () => setIsMobileMenuOpen(false);

    window.addEventListener("wheel", closeMenuOnScrollGesture, {
      passive: true,
    });
    window.addEventListener("touchmove", closeMenuOnScrollGesture, {
      passive: true,
    });

    return () => {
      window.removeEventListener("wheel", closeMenuOnScrollGesture);
      window.removeEventListener("touchmove", closeMenuOnScrollGesture);
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur"
      ref={headerRef}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex min-h-16 items-center justify-between gap-2 py-3">
          <Link
            href="/"
            className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none sm:gap-3"
          >
            <Image
              src="/logo.jpeg"
              alt={`${brandName} Logo`}
              width={48}
              height={48}
              priority
              className="h-10 w-10 shrink-0 rounded-md object-contain"
            />

            <span className="min-w-0 max-w-[180px] whitespace-normal break-words text-sm font-bold leading-tight text-gray-900 sm:max-w-[220px] sm:text-lg lg:max-w-none">
              {brandName}
            </span>
          </Link>

          <nav
            aria-label={isEnglish ? "Primary navigation" : "প্রধান নেভিগেশন"}
            className="hidden items-center gap-5 text-sm font-medium text-gray-700 lg:flex"
          >
            {navigationLinks.map((item) => (
              <Link
                className="whitespace-nowrap hover:text-blue-600"
                href={item.href}
                key={item.href}
              >
                <TranslatedText bn={item.bn} en={item.en} />
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              aria-label={isEnglish ? "Language" : "ভাষা"}
              className="flex rounded-lg border border-gray-200 p-0.5"
              role="group"
            >
              <button
                aria-pressed={language === "bn"}
                className={`rounded-md px-2 py-1.5 text-xs font-semibold ${language === "bn"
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
                className={`rounded-md px-2 py-1.5 text-xs font-semibold ${language === "en"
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
              className="inline-flex h-9 items-center justify-center rounded-lg border border-gray-200 px-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 lg:gap-1.5"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4 lg:hidden"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                {theme === "dark" ? (
                  <path d="M12 3v2m0 14v2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42M3 12h2m14 0h2M5.64 18.36l1.42-1.42m9.88-9.88 1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
                ) : (
                  <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
                )}
              </svg>
              <span className="hidden lg:inline">
                {theme === "dark" ? (
                  <TranslatedText bn="লাইট" en="Light" />
                ) : (
                  <TranslatedText bn="ডার্ক" en="Dark" />
                )}
              </span>
            </button>
            <Link
              className="hidden whitespace-nowrap rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700 lg:inline-flex"
              href="/inquiry"
            >
              <TranslatedText bn="ইনকোয়ারি করুন" en="Make an Inquiry" />
            </Link>
            <button
              aria-controls="mobile-navigation"
              aria-expanded={isMobileMenuOpen}
              aria-label={
                isMobileMenuOpen
                  ? isEnglish
                    ? "Close menu"
                    : "মেনু বন্ধ করুন"
                  : isEnglish
                    ? "Open menu"
                    : "মেনু খুলুন"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-100 lg:hidden"
              onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
              type="button"
            >
              {isMobileMenuOpen ? (
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div
          className={`border-t border-gray-200 pb-4 pt-3 lg:hidden ${isMobileMenuOpen ? "block" : "hidden"
            }`}
          id="mobile-navigation"
        >
          <nav
            aria-label={isEnglish ? "Mobile navigation" : "মোবাইল নেভিগেশন"}
            className="flex flex-col gap-1 text-sm font-medium text-gray-700"
          >
            {navigationLinks.map((item) => (
              <Link
                className="rounded-lg px-3 py-2.5 hover:bg-gray-100 hover:text-blue-600"
                href={item.href}
                key={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <TranslatedText bn={item.bn} en={item.en} />
              </Link>
            ))}
            <Link
              className="mt-2 rounded-lg bg-blue-600 px-3 py-2.5 text-center font-semibold text-white hover:bg-blue-700"
              href="/inquiry"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <TranslatedText bn="ইনকোয়ারি করুন" en="Make an Inquiry" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}