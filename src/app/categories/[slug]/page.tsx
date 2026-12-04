import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getAllCategories,
  getCategoryBySlug,
  getInstituteMeta,
} from '@/services/catalogService';
import { getEnglishCategory } from '@/data/catalogTranslations';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InquiryForm from '@/components/InquiryForm';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import LocalizedMetadata from '@/components/LocalizedMetadata';
import TranslatedText from '@/components/TranslatedText';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((category) => ({ slug: category.slug }));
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

  const title = `${category.title} | ${meta.name}`;

  return {
    title,
    description: category.shortDescription,
    openGraph: {
      title,
      description: category.shortDescription,
      siteName: meta.name,
      type: 'website',
    },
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

  const english = getEnglishCategory(category);
  const pageTitle = `${category.title} | ${meta.name}`;
  const englishTitle = `${english.title} | ${meta.name}`;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <LocalizedMetadata
        bnTitle={pageTitle}
        enTitle={englishTitle}
        bnDescription={category.shortDescription}
        enDescription={english.shortDescription}
      />
      <Navbar brandName={meta.name} />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-12">
        <div className="mb-6">
          <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
            <TranslatedText
              bn="← হোমপেজে ফিরে যান"
              en="← Back to Home"
            />
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-7">
            <div className="site-hero rounded-xl p-6 shadow-xl shadow-slate-900/10">
              <div className="mb-5">
                <ImagePlaceholder
                  label={category.title}
                  labelEn={english.title}
                  imageSrc={category.imageUrl}
                  aspectRatio="wide"
                />
              </div>
              <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
                <TranslatedText bn={category.title} en={english.title} />
              </h1>
              <p className="mt-3 text-base text-slate-300">
                <TranslatedText
                  bn={category.shortDescription}
                  en={english.shortDescription}
                />
              </p>

              <div className="mt-6 grid gap-3 rounded-lg bg-gray-50 p-4 text-xs text-gray-700 sm:grid-cols-2">
                <div>
                  <span className="font-semibold block text-gray-900">
                    <TranslatedText
                      bn="টার্গেট অডিয়েন্স:"
                      en="Target Audience:"
                    />
                  </span>
                  <TranslatedText
                    bn={category.targetAudienceDummy}
                    en={english.targetAudience}
                  />
                </div>
                <div>
                  <span className="font-semibold block text-gray-900">
                    <TranslatedText
                      bn="ব্যাচ / প্রাপ্যতা:"
                      en="Batch / Availability:"
                    />
                  </span>
                  <TranslatedText
                    bn={category.batchOrAvailabilityDummy}
                    en={english.availability}
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                <TranslatedText
                  bn="অন্তর্ভুক্ত বিষয়সমূহ (Topics Covered)"
                  en="Services & Topics"
                />
              </h2>

              <div className="mt-4 divide-y divide-gray-100">
                {category.subTopics.map((topic) => (
                  <div key={topic.id} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="text-base font-semibold text-gray-900">
                      <TranslatedText
                        bn={topic.title}
                        en={english.subTopics[topic.id]?.title ?? topic.title}
                      />
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">
                      <TranslatedText
                        bn={topic.summaryDummy}
                        en={
                          english.subTopics[topic.id]?.summary ??
                          topic.summaryDummy
                        }
                      />
                    </p>
                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
                      <span>
                        <TranslatedText bn="সময়কাল:" en="Duration:" />{" "}
                        {topic.durationDummy}
                      </span>
                      <span>
                        <TranslatedText bn="ফি/চার্জ:" en="Fee/Charge:" />{" "}
                        {topic.feeDummy}
                      </span>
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
        taglineEn={meta.taglineEn}
        phone={meta.phone}
        address={meta.address}
        addressEn={meta.addressEn}
      />
    </div>
  );
}