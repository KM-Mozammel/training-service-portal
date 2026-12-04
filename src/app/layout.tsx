import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SitePreferencesProvider } from "@/components/SitePreferencesProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Training & Technical Services",
  description:
    "প্র্যাকটিক্যাল ইলেকট্রিক্যাল ট্রেনিং ও টেকনিক্যাল সার্ভিস সেন্টার",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <SitePreferencesProvider>
          <main className="flex-1">{children}</main>
        </SitePreferencesProvider>
      </body>
    </html>
  );
}
