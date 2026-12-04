import Link from 'next/link';
import { CategoryItem } from '@/types/catalog';

interface CategoryCardProps {
  category: CategoryItem;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div>
        <h3 className="text-lg font-bold text-gray-900">{category.title}</h3>
        <p className="mt-2 text-sm text-gray-600">{category.shortDescription}</p>

        <ul className="mt-4 space-y-1.5 text-sm text-gray-700">
          {category.subTopics.map((topic) => (
            <li key={topic.id} className="flex items-start gap-2">
              <span className="mt-1 text-blue-600">•</span>
              <span>{topic.title}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <Link
          href={`/categories/${category.slug}`}
          className="inline-flex w-full items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          বিস্তারিত ও ইনকোয়ারি
        </Link>
      </div>
    </div>
  );
}