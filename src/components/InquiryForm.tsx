"use client";

import { useState, type FormEvent } from "react";
import type { CategoryItem } from "@/types/catalog";

export default function InquiryForm({
  categories,
}: {
  categories: CategoryItem[];
}) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <form
      className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      onSubmit={handleSubmit}
    >
      <label className="grid gap-2 font-medium text-slate-800">
        আপনার নাম
        <input
          autoComplete="name"
          className="rounded-lg border border-slate-300 px-4 py-3"
          name="name"
          required
        />
      </label>
      <label className="grid gap-2 font-medium text-slate-800">
        ফোন নম্বর
        <input
          autoComplete="tel"
          className="rounded-lg border border-slate-300 px-4 py-3"
          name="phone"
          required
          type="tel"
        />
      </label>
      <label className="grid gap-2 font-medium text-slate-800">
        ইমেইল (ঐচ্ছিক)
        <input
          autoComplete="email"
          className="rounded-lg border border-slate-300 px-4 py-3"
          name="email"
          type="email"
        />
      </label>
      <label className="grid gap-2 font-medium text-slate-800">
        আগ্রহের বিষয়
        <select
          className="rounded-lg border border-slate-300 bg-white px-4 py-3"
          defaultValue=""
          name="categorySlug"
        >
          <option value="">ক্যাটাগরি বেছে নিন (ঐচ্ছিক)</option>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.title}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 font-medium text-slate-800">
        আপনার বার্তা
        <textarea
          className="min-h-32 rounded-lg border border-slate-300 px-4 py-3"
          name="message"
          required
          rows={4}
        />
      </label>
      <button
        className="rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
        type="submit"
      >
        ইনকোয়ারি জমা দিন
      </button>
      {submitted && (
        <p aria-live="polite" className="text-sm text-amber-800" role="status">
          এটি ডেমো ফর্ম—আপনার তথ্য সংরক্ষণ বা পাঠানো হয়নি। সরাসরি যোগাযোগ করুন।
        </p>
      )}
    </form>
  );
}
