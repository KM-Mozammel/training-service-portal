import type { Metadata } from 'next';
import { getAllCategories, getInstituteMeta } from '@/services/catalogService';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InquiryForm from '@/components/InquiryForm';

export async function generateMetadata(): Promise<Metadata> {
  const meta = await getInstituteMeta();
  return {
    title: `ইনকোয়ারি ও ভর্তি | ${meta.name}`,
    description: 'কোর্স বা সার্ভিস সংক্রান্ত তথ্য ও রেজিস্ট্রেশনের জন্য যোগাযোগ করুন।',
  };
}

export default async function InquiryPage() {
  const [categories, meta] = await Promise.all([
    getAllCategories(),
    getInstituteMeta(),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <Navbar brandName={meta.name} />

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-12">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            কোর্স বা সার্ভিস ইনকোয়ারি
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            নিচের ফর্মটি পূরণ করলে আমাদের পক্ষ থেকে দ্রুত যোগাযোগ করা হবে।
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.65fr]">
          <InquiryForm categories={categories} />
          <aside className="h-fit rounded-2xl bg-slate-950 p-6 text-slate-200">
            <h2 className="text-xl font-bold text-white">সরাসরি যোগাযোগ</h2>
            <p className="mt-5 text-sm font-semibold text-emerald-300">ফোন</p>
            <a className="mt-1 inline-block hover:text-white" href={`tel:${"institute.phone"}`}>
              {"institute.phone"}
            </a>
            <p className="mt-5 text-sm font-semibold text-emerald-300">ইমেইল</p>
            <a className="mt-1 inline-block hover:text-white" href={`mailto:${"institute.email"}`}>
              {"institute.email"}
            </a>
            <p className="mt-5 text-sm font-semibold text-emerald-300">ঠিকানা</p>
            <p className="mt-1 leading-7">{"institute.address"}</p>
            <p className="mt-5 text-sm font-semibold text-emerald-300">
              অফিস সময়
            </p>
            <p className="mt-1 leading-7">{"institute.officeHours"}</p>
          </aside>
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