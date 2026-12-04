export type OfferingType = "training" | "service" | "both";

export interface SubTopicItem {
  id: string;
  title: string;
  offeringType: OfferingType;
  durationDummy: string;
  feeDummy: string;
  summaryDummy: string;
}

export interface CategoryItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  imageUrl: string;
  imageAlt: string;
  targetAudienceDummy: string;
  batchOrAvailabilityDummy: string;
  instructorDummy: string;
  subTopics: SubTopicItem[];
}

export interface LeadInquiry {
  name: string;
  phone: string;
  categorySlug: string;
  message?: string;
  createdAt: string;
}
