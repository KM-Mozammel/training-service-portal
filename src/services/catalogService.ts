import { DUMMY_CATEGORIES, INSTITUTE_META_DUMMY } from "@/data/dummyCatalog";
import type { CategoryItem } from "@/types/catalog";

export async function getAllCategories(): Promise<CategoryItem[]> {
  return DUMMY_CATEGORIES;
}

export async function getCategoryBySlug(
  slug: string,
): Promise<CategoryItem | undefined> {
  return DUMMY_CATEGORIES.find((category) => category.slug === slug);
}

export async function getInstituteMeta() {
  return INSTITUTE_META_DUMMY;
}
