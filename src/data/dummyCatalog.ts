import type { CategoryItem } from "@/types/catalog";

export const INSTITUTE_META_DUMMY = {
  name: "[Institute Name Placeholder]",
  tagline: "প্র্যাকটিক্যাল ইলেকট্রিক্যাল ট্রেনিং ও টেকনিক্যাল সার্ভিস সেন্টার",
  phone: "+880 1XXX-XXXXXX",
  whatsapp: "8801XXXXXXXXX",
  email: "info@example.com",
  address: "[Dummy Address: Area, City]",
  officeHours: "[Dummy: Sat - Thu, 9:00 AM - 6:00 PM]",
  aboutSummary:
    "[Dummy About Text: বাস্তবভিত্তিক ল্যাব ও প্র্যাকটিক্যাল কাজের মাধ্যমে দক্ষতা উন্নয়ন এবং সার্ভিস সাপোর্ট।]",
};

const topic = (
  id: string,
  title: string,
  offeringType: "training" | "both",
  durationDummy: string,
) => ({
  id,
  title,
  offeringType,
  durationDummy: `[Dummy: ${durationDummy}]`,
  feeDummy: "[Dummy: BDT XXXX]",
  summaryDummy: "[Dummy topic details & practical scope]",
});

export const DUMMY_CATEGORIES: CategoryItem[] = [
  {
    id: "cat-1",
    slug: "electrical-wiring-power-system",
    title: "ইলেকট্রিক্যাল ওয়্যারিং ও পাওয়ার সিস্টেম (Electrical Wiring & Power System)",
    shortDescription:
      "হাউজ ওয়্যারিং, পাওয়ার ব্যাকআপ, ড্রয়িং, লোড ক্যালকুলেশন ও প্রয়োজনীয় ইকুইপমেন্ট সিলেকশনের ব্যবহারিক ধারণা।",
    targetAudienceDummy: "[Dummy: Diploma/BSc Students, Technicians, Beginners]",
    batchOrAvailabilityDummy: "[Dummy: Next Batch Soon / Service On Request]",
    instructorDummy: "[Dummy: Instructor Name & Experience]",
    subTopics: [
      topic("sub-1-1", "হাউজ ওয়্যারিং (House Wiring)", "both", "2 Weeks"),
      topic(
        "sub-1-2",
        "আইপিএস (IPS), সোলার (Solar) এবং জেনারেটর (Generator) কানেকশন",
        "both",
        "2 Weeks",
      ),
      topic("sub-1-3", "অটোক্যাড ড্রয়িং (AutoCAD Drawing)", "training", "3 Weeks"),
      topic("sub-1-4", "লোড ক্যালকুলেশন (Load Calculation)", "training", "1 Week"),
      topic(
        "sub-1-5",
        "ক্যাবল ও সার্কিট ব্রেকার সিলেকশন (Cable & Circuit Breaker Selection)",
        "training",
        "1 Week",
      ),
      topic("sub-1-6", "বাসবার সিলেকশন (Busbar Selection)", "training", "1 Week"),
    ],
  },
  {
    id: "cat-2",
    slug: "industrial-control-automation",
    title: "ইন্ডাস্ট্রিয়াল কন্ট্রোল ও অটোমেশন (Industrial Control & Automation)",
    shortDescription:
      "মোটর কন্ট্রোল সার্কিট, কন্ট্রোল ডিভাইস এবং ইন্ডাস্ট্রিয়াল সেন্সর নিয়ে প্র্যাকটিক্যাল কাজ ও প্রশিক্ষণ।",
    targetAudienceDummy:
      "[Dummy: Diploma/BSc Engineering Students, Fresh Graduates]",
    batchOrAvailabilityDummy: "[Dummy: Upcoming Batch / Lab Schedule Dummy]",
    instructorDummy: "[Dummy: Automation Trainer Info Dummy]",
    subTopics: [
      topic(
        "sub-2-1",
        "প্রফেশনাল মোটর কন্ট্রোল (Professional Motor Control)",
        "training",
        "3 Weeks",
      ),
      topic(
        "sub-2-2",
        "রিলে, টাইমার এবং কাউন্টার (Relay, Timer & Counter)",
        "training",
        "2 Weeks",
      ),
      topic(
        "sub-2-3",
        "টেম্পারেচার কন্ট্রোলার (Temperature Controller)",
        "training",
        "1 Week",
      ),
      topic(
        "sub-2-4",
        "ইন্ডাস্ট্রিয়াল সেন্সরসমূহ (Industrial Sensors)",
        "training",
        "2 Weeks",
      ),
    ],
  },
  {
    id: "cat-3",
    slug: "security-communication-system",
    title: "সিকিউরিটি ও কমিউনিকেশন সিস্টেম (Security & Communication System)",
    shortDescription:
      "ইন্টারকম ও সিসি ক্যামেরা সিস্টেমের ইনস্টলেশন, কনফিগারেশন/প্রোগ্রামিং এবং ট্রাবলশুটিং।",
    targetAudienceDummy:
      "[Dummy: Technicians, Job Seekers, Home/Office Clients]",
    batchOrAvailabilityDummy: "[Dummy: Batch & Service Dummy]",
    instructorDummy: "[Dummy: Instructor Info Dummy]",
    subTopics: [
      topic(
        "sub-3-1",
        "ইন্টারকম সিস্টেম ইনস্টলেশন, প্রোগ্রামিং এবং ট্রাবলশুটিং (Intercom Installation, Programming & Troubleshooting)",
        "both",
        "2 Weeks",
      ),
      topic(
        "sub-3-2",
        "সিসি ক্যামেরা ইনস্টলেশন, প্রোগ্রামিং এবং ট্রাবলশুটিং (CC Camera Installation, Programming & Troubleshooting)",
        "both",
        "2 Weeks",
      ),
    ],
  },
  {
    id: "cat-4",
    slug: "refrigeration-home-appliances",
    title: "রেফ্রিজারেশন ও হোম অ্যাপ্লায়েন্স (Refrigeration & Home Appliances)",
    shortDescription:
      "এসি, রেফ্রিজারেটর এবং অন্যান্য গৃহস্থালি যন্ত্রপাতির ইনস্টলেশন, রক্ষণাবেক্ষণ ও ট্রাবলশুটিং।",
    targetAudienceDummy: "[Dummy: Aspiring Technicians, Service Seekers]",
    batchOrAvailabilityDummy: "[Dummy: Batch & Service Dummy]",
    instructorDummy: "[Dummy: Instructor Info Dummy]",
    subTopics: [
      topic(
        "sub-4-1",
        "এসি (AC) এবং রেফ্রিজারেটর (Refrigerator) ইনস্টলেশন ও ট্রাবলশুটিং",
        "both",
        "3 Weeks",
      ),
      topic(
        "sub-4-2",
        "অন্যান্য হোম অ্যাপ্লায়েন্স (Home Appliances) ইনস্টলেশন ও ট্রাবলশুটিং",
        "both",
        "2 Weeks",
      ),
    ],
  },
];
