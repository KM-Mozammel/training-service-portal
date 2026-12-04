'use client';

import React, { useState } from 'react';
import { CategoryItem, LeadInquiry } from '@/types/catalog';

interface InquiryFormProps {
  categories: CategoryItem[];
  defaultCategorySlug?: string;
  onSubmitLead?: (lead: LeadInquiry) => Promise<void> | void;
}

export default function InquiryForm({
  categories,
  defaultCategorySlug = '',
  onSubmitLead,
}: InquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [categorySlug, setCategorySlug] = useState(
    defaultCategorySlug || categories[0]?.slug || ''
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !phone.trim()) {
      setErrorMsg('অনুগ্রহ করে আপনার নাম এবং ফোন নম্বর দিন।');
      return;
    }

    const payload: LeadInquiry = {
      name: name.trim(),
      phone: phone.trim(),
      categorySlug,
      message: message.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    try {
      setSubmitting(true);
      if (onSubmitLead) {
        await onSubmitLead(payload);
      } else {
        // Placeholder: পরে এখানে API route বা database call যুক্ত হবে
        console.log('Lead Inquiry Captured (Dummy):', payload);
      }
      setSubmitted(true);
      setName('');
      setPhone('');
      setMessage('');
    } catch {
      setErrorMsg('তথ্য পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
        <h3 className="text-lg font-semibold">ধন্যবাদ! আপনার তথ্য গ্রহণ করা হয়েছে।</h3>
        <p className="mt-1 text-sm">
          আমরা শীঘ্রই আপনার দেওয়া নম্বরে যোগাযোগ করব।
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800"
        >
          নতুন ইনকোয়ারি করুন
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      <h3 className="text-xl font-bold text-gray-900">
        ভর্তি, কোর্স বা সার্ভিস ইনকোয়ারি
      </h3>
      <p className="text-sm text-gray-600">
        নিচের তথ্যগুলো দিলে আমাদের টিম আপনার সাথে যোগাযোগ করবে।
      </p>

      {errorMsg && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          আপনার নাম *
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="যেমন: মোজাম্মেল / আরিফ"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          ফোন নম্বর *
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="01XXXXXXXXX"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          আগ্রহী ক্যাটাগরি / বিষয়
        </label>
        <select
          value={categorySlug}
          onChange={(e) => setCategorySlug(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none"
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.slug}>
              {cat.title}
            </option>
          ))}
          <option value="general-inquiry">সাধারণ প্রশ্ন / সার্ভিস সাপোর্ট</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          মেসেজ বা পছন্দের সময় (ঐচ্ছিক)
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="কোন কোর্স বা সার্ভিস সম্পর্কে জানতে চান অথবা কখন কথা বলতে সুবিধা?"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
      >
        {submitting ? 'পাঠানো হচ্ছে...' : 'তথ্য পাঠান'}
      </button>
    </form>
  );
}