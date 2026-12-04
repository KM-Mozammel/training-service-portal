import InquiryForm from "@/components/InquiryForm";
import {
  getAllCategories,
  getInstituteMeta,
} from "@/services/catalogService";

export default async function InquiryPage() {
  const [categories, institute] = await Promise.all([
    getAllCategories(),
    getInstituteMeta(),
  ]);

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="font-semibold text-emerald-800">যোগাযোগ</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">
          আপনার প্রয়োজনটি জানান
        </h1>
        <p className="mt-4 leading-7 text-slate-600">
          কোর্স, প্রশিক্ষণ বা টেকনিক্যাল সার্ভিস সম্পর্কে জানতে ফর্মটি পূরণ করুন।
          এটি ডেমো—এখনও তথ্য পাঠানোর ব্যবস্থা যুক্ত করা হয়নি।
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.65fr]">
        <InquiryForm categories={categories} />
        <aside className="h-fit rounded-2xl bg-slate-950 p-6 text-slate-200">
          <h2 className="text-xl font-bold text-white">সরাসরি যোগাযোগ</h2>
          <p className="mt-5 text-sm font-semibold text-emerald-300">ফোন</p>
          <a className="mt-1 inline-block hover:text-white" href={`tel:${institute.phone}`}>
            {institute.phone}
          </a>
          <p className="mt-5 text-sm font-semibold text-emerald-300">ইমেইল</p>
          <a className="mt-1 inline-block hover:text-white" href={`mailto:${institute.email}`}>
            {institute.email}
          </a>
          <p className="mt-5 text-sm font-semibold text-emerald-300">ঠিকানা</p>
          <p className="mt-1 leading-7">{institute.address}</p>
          <p className="mt-5 text-sm font-semibold text-emerald-300">
            অফিস সময়
          </p>
          <p className="mt-1 leading-7">{institute.officeHours}</p>
        </aside>
      </div>
    </section>
  );
}
