import type { Metadata } from "next";
import Link from "next/link";
import CategoryCard from "@/components/CategoryCard";
import Footer from "@/components/Footer";
import LocalizedMetadata from "@/components/LocalizedMetadata";
import Navbar from "@/components/Navbar";
import TranslatedText from "@/components/TranslatedText";
import { getEnglishCategory } from "@/data/catalogTranslations";
import { getAllCategories, getInstituteMeta } from "@/services/catalogService";

export async function generateMetadata(): Promise<Metadata> {
  const institute = await getInstituteMeta();
  return {
    title: `আমাদের সম্পর্কে | ${institute.name}`,
    description: institute.aboutSummary,
  };
}

export default async function AboutPage() {
  const [categories, institute] = await Promise.all([
    getAllCategories(),
    getInstituteMeta(),
  ]);
  const pageTitle = `আমাদের সম্পর্কে | ${institute.name}`;

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <LocalizedMetadata
        bnTitle={pageTitle}
        enTitle={`About Us | ${institute.name}`}
        bnDescription={institute.aboutSummary}
        enDescription={institute.aboutSummaryEn}
      />
      <Navbar brandName={institute.name} />
      <main className="flex-1">
        <section className="site-hero">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
            <p className="text-sm font-semibold text-emerald-300">
              <TranslatedText bn="আমাদের সম্পর্কে" en="About Us" />
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
              {institute.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              <TranslatedText
                bn={institute.tagline}
                en={institute.taglineEn}
              />
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr]">
            <div>
              <h2 className="text-2xl font-bold text-gray-950">
                <TranslatedText
                  bn="হাতে-কলমে শেখা ও টেকনিক্যাল সহায়তা"
                  en="Hands-on Learning & Technical Support"
                />
              </h2>
              <p className="mt-4 leading-8 text-gray-600">
                <TranslatedText
                  bn={institute.aboutSummary}
                  en={institute.aboutSummaryEn}
                />
              </p>
              <p className="mt-4 leading-8 text-gray-600">
                <TranslatedText
                  bn={`আমাদের প্রশিক্ষণ ও সার্ভিসের বিষয়গুলো ${categories.length}টি মূল বিভাগে সাজানো। প্রতিটি বিভাগের পেজে কোর্স ও সার্ভিসের ডামি বিবরণ এবং ইনকোয়ারি ফর্ম রয়েছে।`}
                  en={`Our training and services are organized into ${categories.length} main categories. Each category page includes service details and an inquiry form.`}
                />
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                  href="/courses"
                >
                  <TranslatedText
                    bn="কোর্স ও সার্ভিস দেখুন"
                    en="Browse Courses & Services"
                  />
                </Link>
                <Link
                  className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-100"
                  href="/contact"
                >
                  <TranslatedText bn="যোগাযোগ করুন" en="Contact Us" />
                </Link>
              </div>
            </div>

            <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-950">
                <TranslatedText bn="আমাদের বিভাগ" en="Our Categories" />
              </h2>
              <ul className="mt-4 space-y-3">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      className="font-medium text-blue-700 hover:text-blue-900 hover:underline"
                      href={`/categories/${category.slug}`}
                    >
                      <TranslatedText
                        bn={category.title}
                        en={getEnglishCategory(category).title}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="border-y border-gray-200 bg-white py-12">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-6 text-2xl font-bold text-gray-950">
              <TranslatedText
                bn="প্রশিক্ষণ ও সার্ভিসের ক্ষেত্র"
                en="Training & Service Areas"
              />
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {categories.map((category) => (
                <CategoryCard category={category} key={category.id} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer
        brandName={institute.name}
        tagline={institute.tagline}
        taglineEn={institute.taglineEn}
        phone={institute.phone}
        address={institute.address}
        addressEn={institute.addressEn}
      />
    </div>
  );
}
