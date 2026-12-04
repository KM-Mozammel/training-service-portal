import Link from "next/link";
import CategoryCard from "@/components/CategoryCard";
import {
  getAllCategories,
  getInstituteMeta,
} from "@/services/catalogService";

export default async function Home() {
  const [institute, categories] = await Promise.all([
    getInstituteMeta(),
    getAllCategories(),
  ]);

  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
          <div>
            <p className="font-semibold text-emerald-300">
              হাতে-কলমে শেখা, বাস্তব দক্ষতা
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              {institute.tagline}
            </h1>
            <p className="mt-6 max-w-2xl leading-8 text-slate-300">
              {institute.aboutSummary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className="rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
                href="#categories"
              >
                কোর্স ও সার্ভিস দেখুন
              </Link>
              <Link
                className="rounded-lg border border-slate-500 px-5 py-3 font-semibold text-white hover:bg-slate-800"
                href="/inquiry"
              >
                ইনকোয়ারি করুন
              </Link>
            </div>
          </div>
          <aside className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <p className="text-sm font-semibold text-emerald-300">
              যোগাযোগের তথ্য
            </p>
            <p className="mt-4 font-semibold">{institute.phone}</p>
            <p className="mt-2 text-slate-300">{institute.email}</p>
            <p className="mt-4 leading-7 text-slate-400">{institute.address}</p>
          </aside>
        </div>
      </section>

      <section
        className="mx-auto max-w-6xl px-5 py-16 sm:py-20"
        id="categories"
      >
        <div className="mb-8 max-w-2xl">
          <p className="font-semibold text-emerald-800">আমাদের বিষয়সমূহ</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-950">
            প্রশিক্ষণ ও টেকনিক্যাল সার্ভিস
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            আপনার প্রয়োজন অনুযায়ী ক্যাটাগরি বেছে নিয়ে কোর্স, সার্ভিস ও বিস্তারিত
            তথ্য দেখুন।
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((category) => (
            <CategoryCard category={category} key={category.id} />
          ))}
        </div>
      </section>
    </>
  );
}
