import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllCategories, getInstituteMeta } from '@/services/catalogService';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CategoryCard from '@/components/CategoryCard';
import InquiryForm from '@/components/InquiryForm';

export async function generateMetadata(): Promise<Metadata> {
  const meta = await getInstituteMeta();
  return {
    title: `${meta.name} | ${meta.tagline}`,
    description: meta.aboutSummary,
  };
}

export default async function HomePage() {
  const [categories, meta] = await Promise.all([
    getAllCategories(),
    getInstituteMeta(),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <Navbar brandName={meta.name} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
            <p className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              Training &amp; Service
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
              {meta.tagline}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
              {meta.aboutSummary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#categories"
                className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                কোর্স ও সার্ভিস দেখুন
              </Link>
              <Link
                href="#inquiry-section"
                className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-100"
              >
                ভর্তি / ইনকোয়ারি ফর্ম
              </Link>
            </div>
          </div>
        </section>

        {/* Core Categories Section */}
        <section id="categories" className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              আমাদের মূল বিভাগসমূহ
            </h2>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              ইলেকট্রিক্যাল ওয়্যারিং, অটোমেশন, সিকিউরিটি এবং অ্যাপ্লায়েন্সের ট্রেনিং ও সার্ভিস।
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* Training vs Service & Trust Block */}
        <section className="border-y border-gray-200 bg-white py-14">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-gray-900">ট্রেনিং প্রোগ্রাম</h3>
              <p className="mt-2 text-sm text-gray-600">
                প্র্যাকটিক্যাল স্কিল ও বাস্তব কাজের ধারণায় জোর দিয়ে কোর্স কাঠামো সাজানো।
              </p>
              <p className="mt-3 text-xs font-medium text-gray-500">
                ব্যাচ তথ্য: {categories[0]?.batchOrAvailabilityDummy}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-gray-900">সার্ভিস ও সাপোর্ট</h3>
              <p className="mt-2 text-sm text-gray-600">
                সংশ্লিষ্ট সিস্টেম ও ডিভাইসের ইনস্টলেশন, কানেকশন এবং ট্রাবলশুটিং সুবিধা।
              </p>
              <p className="mt-3 text-xs font-medium text-gray-500">
                অফিস সময়: {meta.officeHours}
              </p>
            </div>
          </div>
        </section>

        {/* Lead Capture Section */}
        <section id="inquiry-section" className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold text-gray-900">
                কোর্স বা সার্ভিস নিয়ে জানতে চান?
              </h2>
              <p className="mt-3 text-sm text-gray-600">
                আপনার নাম, ফোন নম্বর এবং পছন্দের বিষয় নির্বাচন করে মেসেজ পাঠান।
              </p>
              <div className="mt-6 space-y-2 rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-700">
                <p><strong>ফোন:</strong> {meta.phone}</p>
                <p><strong>ঠিকানা:</strong> {meta.address}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm categories={categories} />
            </div>
          </div>
        </section>
      </main>

      <Footer
        brandName={meta.name}
        tagline={meta.tagline}
        phone={meta.phone}
        address={meta.address}
      />
    </div>
  );
}