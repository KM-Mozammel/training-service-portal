import Link from "next/link";
import type { CategoryItem } from "@/types/catalog";

export default function CategoryCard({
  category,
}: {
  category: CategoryItem;
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold text-emerald-700">
        {category.subTopics.length}টি কোর্স/সার্ভিস
      </p>
      <h3 className="mt-3 text-xl font-bold leading-snug text-slate-950">
        {category.title}
      </h3>
      <p className="mt-3 flex-1 leading-7 text-slate-600">
        {category.shortDescription}
      </p>
      <Link
        className="mt-6 inline-flex font-semibold text-emerald-800 hover:text-emerald-600"
        href={`/categories/${category.slug}`}
      >
        বিস্তারিত দেখুন <span aria-hidden="true" className="ml-2">→</span>
      </Link>
    </article>
  );
}
