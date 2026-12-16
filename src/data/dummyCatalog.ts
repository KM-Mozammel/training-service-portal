import type { CategoryItem, OfferingType } from "@/types/catalog";

export const INSTITUTE_META_DUMMY = {
  name: "Electron Control & Automation Technology",
  tagline: "প্র্যাকটিক্যাল ইলেকট্রিক্যাল ট্রেনিং ও টেকনিক্যাল সার্ভিস সেন্টার",
  taglineEn: "Practical Electrical Training & Technical Service Center",
  heroImageDummy: "/images/hero-placeholder.jpeg",
  heroImageAlt: "প্র্যাকটিক্যাল ইলেকট্রিক্যাল ল্যাব ও ট্রেনিং পরিবেশ",
  heroImageAltEn: "Practical electrical lab and training environment",
  phone: "+880 1518-793541",
  whatsapp: "+880 1518-793541",
  email: "ecatinformation@gmail.com",
  address: "০৫, লেভেল–০২, ওমর-শাহজাহান টাওয়ার, আজমপুর কাঁচাবাজার, উত্তরা, ঢাকা–১২৩০",
  addressEn: "05, Level -02, OMAR-SHAHJAHAN TOWER, AZAMPUR KHACHABAZAR, UTTARA, DHAKA -1230",
  officeHours: "শনি - শুক্র, সকাল ১০টা - রাত ১০টা",
  officeHoursEn: "Sat - Fri, 10:00 AM - 10:00 PM]",
  aboutSummary:"বাস্তবভিত্তিক ল্যাব ও হাতে-কলমে কাজের মাধ্যমে দক্ষতা উন্নয়ন এবং সার্ভিস সাপোর্ট।",
  aboutSummaryEn:"Building practical skills through hands-on lab work and technical service support.",
};

const topic = (
  id: string,
  title: string,
  offeringType: OfferingType,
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
    imageUrl: "/images/categories/wiring.jpeg",
    imageAlt: "Electrical Wiring & Power System Lab",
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
    imageUrl: "/images/categories/automation.jpeg",
    imageAlt: "Industrial Control & Automation Setup",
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
    imageUrl: "/images/categories/security.jpeg",
    imageAlt: "Security & Communication System Setup",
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
    imageUrl: "/images/categories/refrigeration.jpeg",
    imageAlt: "Refrigeration & Home Appliances Lab",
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
  {
    id: "cat-5",
    slug: "medical-machinery-service",
    title: "মেডিক্যাল মেশিনারিজ সার্ভিস (Medical Machinery Service)",
    shortDescription:
      "আইসিইউ (ICU) ও সিসিইউ (CCU) মেশিনারিজ, পেশেন্ট মনিটর, ইনফিউশন পাম্প, সিরিঞ্জ পাম্প, ডিফিব্রিলেটর, সাকার মেশিন, মেডিকেল রেফ্রিজারেটর এবং টেম্পারেচার কন্ট্রোলার-এর নিয়মিত সার্ভিসিং ও ত্রুটি নিরসন।",
    imageUrl: "/images/categories/medical-equipment.jpeg",
    imageAlt: "Hospital medical machinery service equipment",
    targetAudienceDummy: "[Dummy: Hospitals, Clinics, Medical Centers]",
    batchOrAvailabilityDummy: "[Dummy: Regular Service On Request]",
    instructorDummy: "[Dummy: Service Technician Information]",
    subTopics: [
      {
        id: "sub-5-1",
        title: "হাসপাতাল ও ক্লিনিকের মেডিক্যাল মেশিনারিজ সার্ভিসিং",
        offeringType: "service",
        durationDummy: "[Dummy: Regular maintenance schedule]",
        feeDummy: "[Dummy: BDT XXXX]",
        summaryDummy:
          "ICU ও CCU মেশিনারিজ, পেশেন্ট মনিটর, ইনফিউশন ও সিরিঞ্জ পাম্প, ডিফিব্রিলেটর এবং সাকার মেশিনের সার্ভিসিং ও ত্রুটি নিরসন।",
      },
      {
        id: "sub-5-2",
        title: "মেডিকেল রেফ্রিজারেটর ও টেম্পারেচার কন্ট্রোলার",
        offeringType: "service",
        durationDummy: "[Dummy: Regular maintenance schedule]",
        feeDummy: "[Dummy: BDT XXXX]",
        summaryDummy:
          "মেডিকেল রেফ্রিজারেটর ও টেম্পারেচার কন্ট্রোলারের নিয়মিত সার্ভিসিং এবং ত্রুটি নিরসন।",
      },
    ],
  },
  {
    id: "cat-6",
    slug: "industrial-motor-control",
    title: "অ্যাডভান্সড মোটর কন্ট্রোলিং (Industrial Control & Advanced Motor Controlling)",
    shortDescription:
      "ইন্ডাস্ট্রিয়াল মোটর কন্ট্রোল, DOL, Star-Delta, Forward-Reverse, Electrical Interlocking, Relay, Timer, Counter, Temperature Controller, VFD ও Servo Drive-এর মাধ্যমে মোটর স্পিড কন্ট্রোল, ইন্ডাস্ট্রিয়াল সেন্সর, প্রোটেকশন সিস্টেম এবং কন্ট্রোল প্যানেল ফল্ট ফাইন্ডিং ও ট্রাবলশুটিং।",
    imageUrl: "/images/categories/industrial-motor-control.jpeg",
    imageAlt: "Industrial motor control panel and electrical automation system",
    targetAudienceDummy: "[Dummy: Industrial Technicians, Electrical Engineers, Maintenance Engineers, Factory Personnel]",
    batchOrAvailabilityDummy: "[Dummy: Training Batch / Practical Workshop Availability]",
    instructorDummy: "[Dummy: Industrial Motor Control Instructor Information]",
    subTopics: [
      {
        id: "sub-6-1",
        title: "প্রফেশনাল মোটর কন্ট্রোল (Professional Motor Control)",
        offeringType: "training",
        durationDummy: "[Dummy: Training Duration]",
        feeDummy: "[Dummy: BDT XXXX]",
        summaryDummy:
          "DOL, Star-Delta, Forward-Reverse Motor Control, Electrical Interlocking এবং Industrial Motor Starting & Stopping System-এর ব্যবহারিক প্রশিক্ষণ।",
      },
      {
        id: "sub-6-2",
        title: "রিলে, টাইমার, কাউন্টার ও টেম্পারেচার কন্ট্রোলার",
        offeringType: "training",
        durationDummy: "[Dummy: Training Duration]",
        feeDummy: "[Dummy: BDT XXXX]",
        summaryDummy:
          "Industrial Relay, Timer, Counter এবং Temperature Controller-এর কার্যপ্রণালি, Wiring, Configuration ও Practical Application।",
      },
      {
        id: "sub-6-3",
        title: "ভিএফডি ও সার্ভো ড্রাইভ (VFD & Servo Drive)",
        offeringType: "training",
        durationDummy: "[Dummy: Training Duration]",
        feeDummy: "[Dummy: BDT XXXX]",
        summaryDummy:
          "VFD ও Servo Drive পরিচিতি, Parameter Setting, Motor Speed Control, Direction Control এবং Industrial Applications-এর ব্যবহারিক প্রশিক্ষণ।",
      },
      {
        id: "sub-6-4",
        title: "ইন্ডাস্ট্রিয়াল সেন্সর ও প্রোটেকশন সিস্টেম",
        offeringType: "training",
        durationDummy: "[Dummy: Training Duration]",
        feeDummy: "[Dummy: BDT XXXX]",
        summaryDummy:
          "Proximity, Photoelectric, Limit এবং Temperature Sensor-এর ব্যবহার, Sensor Wiring, Motor Overload, Short Circuit ও অন্যান্য Electrical Protection System।",
      },
      {
        id: "sub-6-5",
        title: "কন্ট্রোল প্যানেল ফল্ট ফাইন্ডিং ও ট্রাবলশুটিং",
        offeringType: "training",
        durationDummy: "[Dummy: Training Duration]",
        feeDummy: "[Dummy: BDT XXXX]",
        summaryDummy:
          "Industrial Control Panel-এর Wiring Inspection, Electrical Fault Diagnosis, Relay ও Contactor Troubleshooting এবং Motor Control Circuit Repair-এর ব্যবহারিক প্রশিক্ষণ।",
      },
    ],
  },
];
