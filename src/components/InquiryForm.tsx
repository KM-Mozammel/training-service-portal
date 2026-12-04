"use client";

import { useState, type FormEvent } from "react";
import { getEnglishCategory } from "@/data/catalogTranslations";
import { useSitePreferences } from "@/components/SitePreferencesProvider";
import TranslatedText from "@/components/TranslatedText";
import type { CategoryItem, LeadInquiry } from "@/types/catalog";

interface InquiryFormProps {
  categories: CategoryItem[];
  defaultCategorySlug?: string;
  onSubmitLead?: (lead: LeadInquiry) => Promise<void> | void;
}

export default function InquiryForm({
  categories,
  defaultCategorySlug = "",
  onSubmitLead,
}: InquiryFormProps) {
  const { language } = useSitePreferences();
  const isEnglish = language === "en";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [categorySlug, setCategorySlug] = useState(
    defaultCategorySlug || categories[0]?.slug || "",
  );
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionIsDemo, setSubmissionIsDemo] = useState(false);
  const [errorCode, setErrorCode] = useState<"required" | "submit" | "">("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorCode("");

    if (!name.trim() || !phone.trim()) {
      setErrorCode("required");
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
        setSubmissionIsDemo(false);
      } else {
        setSubmissionIsDemo(true);
      }
      setSubmitted(true);
      setName("");
      setPhone("");
      setMessage("");
    } catch (error) {
      console.error("Inquiry submission failed", error);
      setErrorCode("submit");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
        <h3 className="text-lg font-semibold">
          {submissionIsDemo ? (
            <TranslatedText
              bn="ডেমো ইনকোয়ারি তৈরি হয়েছে"
              en="Demo inquiry created"
            />
          ) : (
            <TranslatedText
              bn="ধন্যবাদ! আপনার তথ্য গ্রহণ করা হয়েছে।"
              en="Thank you! Your inquiry has been received."
            />
          )}
        </h3>
        <p className="mt-1 text-sm">
          {submissionIsDemo ? (
            <TranslatedText
              bn="এটি শুধু ডেমো—তথ্য সংরক্ষণ বা পাঠানো হয়নি।"
              en="This is a demo only; your information was not saved or sent."
            />
          ) : (
            <TranslatedText
              bn="আমরা শীঘ্রই আপনার দেওয়া নম্বরে যোগাযোগ করব।"
              en="We will contact you soon using the number you provided."
            />
          )}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800"
        >
          <TranslatedText
            bn="নতুন ইনকোয়ারি করুন"
            en="Create Another Inquiry"
          />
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
        <TranslatedText
          bn="ভর্তি, কোর্স বা সার্ভিস ইনকোয়ারি"
          en="Admission, Course, or Service Inquiry"
        />
      </h3>
      <p className="text-sm text-gray-600">
        <TranslatedText
          bn="নিচের তথ্যগুলো দিলে আমাদের টিম আপনার সাথে যোগাযোগ করবে।"
          en="Share your details and our team will get in touch."
        />
      </p>

      {errorCode && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {errorCode === "required" ? (
            <TranslatedText
              bn="অনুগ্রহ করে আপনার নাম এবং ফোন নম্বর দিন।"
              en="Please enter your name and phone number."
            />
          ) : (
            <TranslatedText
              bn="তথ্য পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
              en="There was a problem sending your inquiry. Please try again."
            />
          )}
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          <TranslatedText bn="আপনার নাম *" en="Your Name *" />
        </label>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={
            isEnglish ? "For example: Alex Rahman" : "যেমন: মোজাম্মেল / আরিফ"
          }
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          <TranslatedText bn="ফোন নম্বর *" en="Phone Number *" />
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder={isEnglish ? "+8801XXXXXXXXX" : "01XXXXXXXXX"}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          <TranslatedText
            bn="আগ্রহী ক্যাটাগরি / বিষয়"
            en="Category / Topic of Interest"
          />
        </label>
        <select
          value={categorySlug}
          onChange={(event) => setCategorySlug(event.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none"
        >
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {isEnglish
                ? getEnglishCategory(category).title
                : category.title}
            </option>
          ))}
          <option value="general-inquiry">
            {isEnglish
              ? "General Question / Service Support"
              : "সাধারণ প্রশ্ন / সার্ভিস সাপোর্ট"}
          </option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          <TranslatedText
            bn="মেসেজ বা পছন্দের সময় (ঐচ্ছিক)"
            en="Message or Preferred Time (Optional)"
          />
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={
            isEnglish
              ? "Which course or service are you interested in, and when is a good time to contact you?"
              : "কোন কোর্স বা সার্ভিস সম্পর্কে জানতে চান অথবা কখন কথা বলতে সুবিধা?"
          }
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
      >
        {submitting ? (
          <TranslatedText bn="পাঠানো হচ্ছে..." en="Sending..." />
        ) : (
          <TranslatedText bn="তথ্য পাঠান" en="Send Inquiry" />
        )}
      </button>
    </form>
  );
}
