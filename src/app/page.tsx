import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllCategories, getInstituteMeta } from '@/services/catalogService';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CategoryCard from '@/components/CategoryCard';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import InquiryForm from '@/components/InquiryForm';
import LocalizedMetadata from '@/components/LocalizedMetadata';
import TranslatedText from '@/components/TranslatedText';
import { getEnglishCategory } from '@/data/catalogTranslations';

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
  const firstCategoryEnglish = categories[0]
    ? getEnglishCategory(categories[0])
    : undefined;
  const pageTitle = `${meta.name} | ${meta.tagline}`;
  const pageDescription = meta.aboutSummary;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <LocalizedMetadata
        bnTitle={pageTitle}
        enTitle={`${meta.name} | ${meta.taglineEn}`}
        bnDescription={pageDescription}
        enDescription={meta.aboutSummaryEn}
      />
      <Navbar brandName={meta.name} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="site-hero">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:py-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-block rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                <TranslatedText bn="প্রশিক্ষণ ও সার্ভিস" en="Training & Service" />
              </p>
              <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                <TranslatedText bn={meta.tagline} en={meta.taglineEn} />
              </h1>
              <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                <TranslatedText
                  bn={meta.aboutSummary}
                  en={meta.aboutSummaryEn}
                />
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#categories"
                  className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <TranslatedText bn="কোর্স ও সার্ভিস দেখুন" en="Explore Courses & Services" />
                </Link>
                <Link
                  href="#inquiry-section"
                  className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-100"
                >
                  <TranslatedText bn="ভর্তি / ইনকোয়ারি ফর্ম" en="Admission / Inquiry Form" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ImagePlaceholder
                label={meta.heroImageAlt}
                labelEn={meta.heroImageAltEn}
                imageSrc="/images/hero.jpeg"
                aspectRatio="video"
              />
            </div>
          </div>
        </section>

        {/* Slogan Marquee Section */}
        <section className="overflow-hidden border-y border-gray-200 bg-gray-50 py-4 dark:border-slate-700 dark:bg-slate-900">
          <div className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-center gap-12">
                <p className="text-base font-bold tracking-wide text-slate-800 dark:text-white sm:text-xl">
                  <TranslatedText
                    bn="কারিগরি শিক্ষা নিলে বিশ্ব জুড়ে কর্ম মিলে।"
                    en="Technical education creates opportunities worldwide."
                  />
                </p>

                <span className="text-emerald-600 dark:text-emerald-400">✦</span>

                <p className="text-base font-bold tracking-wide text-emerald-700 dark:text-emerald-300 sm:text-xl">
                  <TranslatedText
                    bn="দক্ষ জনবল তৈরি আমাদের মূল উদ্দেশ্য।"
                    en="Developing skilled manpower is our primary goal."
                  />
                </p>

                <span className="text-emerald-600 dark:text-emerald-400">✦</span>
              </div>
            ))}
          </div>
        </section>

        {/* Core Categories Section */}
        <section id="categories" className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              <TranslatedText bn="আমাদের মূল বিভাগসমূহ" en="Our Core Categories" />
            </h2>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              <TranslatedText
                bn="ইলেকট্রিক্যাল ওয়্যারিং, অ্যাডভান্স মোটর কন্ট্রোলিং, ইন্ডাস্ট্রিয়াল অটোমেশন, সিকিউরিটি, অ্যাপ্লায়েন্স ও মেডিক্যাল মেশিনারিজের ট্রেনিং ও সার্ভিস।"
                en="Training and services in electrical wiring, automation, security, appliances, and medical equipment."
              />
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
              <h3 className="text-lg font-bold text-gray-900">
                <TranslatedText bn="ট্রেনিং প্রোগ্রাম" en="Training Programs" />
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                <TranslatedText
                  bn="প্র্যাকটিক্যাল স্কিল ও বাস্তব কাজের ধারণায় জোর দিয়ে কোর্স কাঠামো সাজানো।"
                  en="Courses focus on practical skills and real-world work."
                />
              </p>
              <p className="mt-3 text-xs font-medium text-gray-500">
                <TranslatedText bn="ব্যাচ তথ্য:" en="Batch information:" />{" "}
                {categories[0] && (
                  <TranslatedText
                    bn={"প্রতি মাসের ১ তারিখ।"}
                    en={"1st day of every month"}
                  />
                )}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-gray-900">
                <TranslatedText bn="সার্ভিস ও সাপোর্ট" en="Services & Support" />
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                <TranslatedText
                  bn="সংশ্লিষ্ট সিস্টেম ও ডিভাইসের ইনস্টলেশন, কানেকশন এবং ট্রাবলশুটিং সুবিধা।"
                  en="Installation, connection, and troubleshooting for relevant systems and equipment."
                />
              </p>
              <p className="mt-3 text-xs font-medium text-gray-500">
                <TranslatedText bn="অফিস সময়:" en="Office hours:" />{" "}
                <TranslatedText
                  bn={meta.officeHours}
                  en={meta.officeHoursEn}
                />
              </p>
            </div>
          </div>
        </section>

        {/* Lead Capture Section */}
        <section id="inquiry-section" className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold text-gray-900">
                <TranslatedText
                  bn="কোর্স বা সার্ভিস নিয়ে জানতে চান?"
                  en="Have a question about a course or service?"
                />
              </h2>
              <p className="mt-3 text-sm text-gray-600">
                <TranslatedText
                  bn="আপনার নাম, ফোন নম্বর এবং পছন্দের বিষয় নির্বাচন করে মেসেজ পাঠান।"
                  en="Send us your name, phone number, and the course or service you are interested in."
                />
              </p>
              <div className="mt-6 space-y-2 rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-700">
                <p><strong><TranslatedText bn="ট্রেইনিং:" en="Phone:" /></strong> {meta.phone}</p>
                <p><strong><TranslatedText bn="সার্ভিস:" en="Phone:" /></strong> +880 1745-169761</p>
                <p>
                  <strong><TranslatedText bn="ঠিকানা:" en="Address:" /></strong>{" "}
                  <TranslatedText bn={meta.address} en={meta.addressEn} />
                </p>
              </div>
              {/* Embedded Map */}
              <div className="mt-6 h-72 w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-xs">
                <iframe
                  title="Google Maps Location - Omar Shahjahan Tower, Uttara"
                  src="https://maps.google.com/maps?q=Omar+Shahjahan+Tower,+Azampur+Kachabazar,+Uttara,+Dhaka+1230&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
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
        taglineEn={meta.taglineEn}
        phone={meta.phone}
        address={meta.address}
        addressEn={meta.addressEn}
      />
    </div>
  );
}