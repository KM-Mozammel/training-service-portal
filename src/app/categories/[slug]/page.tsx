import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getAllCategories,
  getCategoryBySlug,
  getInstituteMeta,
} from '@/services/catalogService';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InquiryForm from '@/components/InquiryForm';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  const meta = await getInstituteMeta();

  if (!category) {
    return { title: `ক্যাটাগরি পাওয়া যায়নি | ${meta.name}` };
  }

  return {
    title: `${category.title} | ${meta.name}`,
    description: category.shortDescription,
  };
}

export default async function CategoryDetailPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const [category, allCategories, meta] = await Promise.all([
    getCategoryBySlug(slug),
    getAllCategories(),
    getInstituteMeta(),
  ]);

  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <Navbar brandName={meta.name} />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-12">
        <div className="mb-6">
          <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
            ← হোমপেজে ফিরে যান
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                {category.title}
              </h1>
              <p className="mt-3 text-base text-gray-600">
                {category.shortDescription}
              </p>

              <div className="mt-6 grid gap-3 rounded-lg bg-gray-50 p-4 text-xs text-gray-700 sm:grid-cols-2">
                <div>
                  <span className="font-semibold block text-gray-900">টার্গেট অডিয়েন্স:</span>
                  {category.targetAudienceDummy}
                </div>
                <div>
                  <span className="font-semibold block text-gray-900">ব্যাচ / প্রাপ্যতা:</span>
                  {category.batchOrAvailabilityDummy}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                অন্তর্ভুক্ত বিষয়সমূহ (Topics Covered)
              </h2>

              <div className="mt-4 divide-y divide-gray-100">
                {category.subTopics.map((topic) => (
                  <div key={topic.id} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="text-base font-semibold text-gray-900">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">
                      {topic.summaryDummy}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
                      <span>সময়কাল: {topic.durationDummy}</span>
                      <span>ফি/চার্জ: {topic.feeDummy}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <InquiryForm
              categories={allCategories}
              defaultCategorySlug={category.slug}
            />
          </div>
        </div>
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