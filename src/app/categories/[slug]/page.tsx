import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllCategories,
  getCategoryBySlug,
} from "@/services/catalogService";

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export default async function CategoryPage({
  params,
}: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <Link
        className="font-semibold text-emerald-800 hover:text-emerald-600"
        href="/#categories"
      >
        ← সব ক্যাটাগরি
      </Link>
      <div className="mt-8 max-w-3xl">
        <p className="font-semibold text-emerald-800">
          {category.subTopics.length}টি কোর্স/সার্ভিস
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
          {category.title}
        </h1>
        <p className="mt-5 leading-8 text-slate-600">
          {category.shortDescription}
        </p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="grid gap-4">
          {category.subTopics.map((topic) => (
            <article
              className="rounded-2xl border border-slate-200 bg-white p-6"
              key={topic.id}
            >
              <h2 className="text-xl font-bold text-slate-950">
                {topic.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                {topic.summaryDummy}
              </p>
              <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-slate-800">সময়কাল</dt>
                  <dd className="mt-1 text-slate-600">{topic.durationDummy}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-800">ফি</dt>
                  <dd className="mt-1 text-slate-600">{topic.feeDummy}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-semibold text-slate-800">
                    প্রশিক্ষণ/সার্ভিস
                  </dt>
                  <dd className="mt-1 text-slate-600">
                    {topic.offeringType === "both"
                      ? "প্রশিক্ষণ ও সার্ভিস"
                      : topic.offeringType === "training"
                        ? "প্রশিক্ষণ"
                        : "সার্ভিস"}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <aside className="h-fit rounded-2xl bg-slate-100 p-6">
          <h2 className="text-lg font-bold text-slate-950">আরও তথ্য</h2>
          <p className="mt-4 text-sm font-semibold text-slate-800">
            কাদের জন্য
          </p>
          <p className="mt-1 leading-7 text-slate-600">
            {category.targetAudienceDummy}
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-800">
            ব্যাচ/প্রাপ্যতা
          </p>
          <p className="mt-1 leading-7 text-slate-600">
            {category.batchOrAvailabilityDummy}
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-800">
            প্রশিক্ষক
          </p>
          <p className="mt-1 leading-7 text-slate-600">
            {category.instructorDummy}
          </p>
          <Link
            className="mt-6 inline-flex rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
            href="/inquiry"
          >
            এই বিষয়ে ইনকোয়ারি করুন
          </Link>
        </aside>
      </div>
    </section>
  );
}
