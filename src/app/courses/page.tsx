import type { Metadata } from "next";
import CategoryCard from "@/components/CategoryCard";
import Footer from "@/components/Footer";
import LocalizedMetadata from "@/components/LocalizedMetadata";
import Navbar from "@/components/Navbar";
import TranslatedText from "@/components/TranslatedText";
import { getAllCategories, getInstituteMeta } from "@/services/catalogService";

export async function generateMetadata(): Promise<Metadata> {
  const institute = await getInstituteMeta();
  return {
    title: `কোর্স ও সার্ভিস | ${institute.name}`,
    description:
      "ইলেকট্রিক্যাল, অটোমেশন, সিকিউরিটি, হোম অ্যাপ্লায়েন্স ও মেডিক্যাল যন্ত্রপাতির প্রশিক্ষণ এবং টেকনিক্যাল সার্ভিস দেখুন।",
  };
}

export default async function CoursesPage() {
  const [categories, institute] = await Promise.all([
    getAllCategories(),
    getInstituteMeta(),
  ]);
  const pageTitle = `কোর্স ও সার্ভিস | ${institute.name}`;
  const pageDescription =
    "ইলেকট্রিক্যাল, অটোমেশন, সিকিউরিটি, হোম অ্যাপ্লায়েন্স ও মেডিক্যাল যন্ত্রপাতির প্রশিক্ষণ এবং টেকনিক্যাল সার্ভিস দেখুন।";

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <LocalizedMetadata
        bnTitle={pageTitle}
        enTitle={`Courses & Services | ${institute.name}`}
        bnDescription={pageDescription}
        enDescription="Explore training and technical services for electrical, automation, security, home appliance, and medical equipment."
      />
      <Navbar brandName={institute.name} />
      <main className="flex-1">
        <section className="site-hero">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
            <p className="text-sm font-semibold text-emerald-300">
              <TranslatedText
                bn="কোর্স ও টেকনিক্যাল সার্ভিস"
                en="Courses & Technical Services"
              />
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              <TranslatedText
                bn="আপনার প্রয়োজনের প্রশিক্ষণ ও সার্ভিস বেছে নিন"
                en="Find the training or service you need"
              />
            </h1>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              <TranslatedText
                bn="প্রতিটি বিভাগের বিস্তারিত, বিষয়বস্তু এবং ইনকোয়ারি অপশন দেখতে ক্যাটাগরি নির্বাচন করুন।"
                en="Choose a category to explore its details, topics, and inquiry options."
              />
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <div className="grid gap-6 md:grid-cols-2">
            {categories.map((category) => (
              <CategoryCard category={category} key={category.id} />
            ))}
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
