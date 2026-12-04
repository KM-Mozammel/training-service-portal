import type { CategoryItem } from "@/types/catalog";

interface EnglishTopic {
  title: string;
  summary?: string;
}

interface EnglishCategory {
  title: string;
  shortDescription: string;
  targetAudience: string;
  availability: string;
  instructor: string;
  subTopics: Record<string, EnglishTopic>;
}

const englishCategories: Record<string, EnglishCategory> = {
  "electrical-wiring-power-system": {
    title: "Electrical Wiring & Power Systems",
    shortDescription:
      "Practical training in house wiring, backup power, electrical drawings, load calculations, and equipment selection.",
    targetAudience: "[Demo: Diploma/BSc students, technicians, and beginners]",
    availability: "[Demo: Next batch soon / service on request]",
    instructor: "[Demo: Instructor name and experience]",
    subTopics: {
      "sub-1-1": { title: "House Wiring" },
      "sub-1-2": { title: "IPS, Solar, and Generator Connections" },
      "sub-1-3": { title: "AutoCAD Drawing" },
      "sub-1-4": { title: "Load Calculation" },
      "sub-1-5": { title: "Cable and Circuit Breaker Selection" },
      "sub-1-6": { title: "Busbar Selection" },
    },
  },
  "industrial-control-automation": {
    title: "Industrial Control & Automation",
    shortDescription:
      "Hands-on training with motor control circuits, control devices, and industrial sensors.",
    targetAudience:
      "[Demo: Diploma/BSc engineering students and recent graduates]",
    availability: "[Demo: Upcoming batch / lab schedule to be announced]",
    instructor: "[Demo: Automation trainer information]",
    subTopics: {
      "sub-2-1": { title: "Professional Motor Control" },
      "sub-2-2": { title: "Relays, Timers, and Counters" },
      "sub-2-3": { title: "Temperature Controllers" },
      "sub-2-4": { title: "Industrial Sensors" },
    },
  },
  "security-communication-system": {
    title: "Security & Communication Systems",
    shortDescription:
      "Installation, configuration/programming, and troubleshooting for intercom and CCTV camera systems.",
    targetAudience:
      "[Demo: Technicians, job seekers, and home/office clients]",
    availability: "[Demo: Batch schedule and services on request]",
    instructor: "[Demo: Instructor information]",
    subTopics: {
      "sub-3-1": {
        title: "Intercom Installation, Programming, and Troubleshooting",
      },
      "sub-3-2": {
        title: "CCTV Camera Installation, Programming, and Troubleshooting",
      },
    },
  },
  "refrigeration-home-appliances": {
    title: "Refrigeration & Home Appliances",
    shortDescription:
      "Installation, maintenance, and troubleshooting for air conditioners, refrigerators, and other home appliances.",
    targetAudience:
      "[Demo: Aspiring technicians and customers seeking service]",
    availability: "[Demo: Batch schedule and services on request]",
    instructor: "[Demo: Instructor information]",
    subTopics: {
      "sub-4-1": {
        title: "Air Conditioner and Refrigerator Installation & Troubleshooting",
      },
      "sub-4-2": {
        title: "Home Appliance Installation & Troubleshooting",
      },
    },
  },
  "medical-machinery-service": {
    title: "Medical Equipment Service",
    shortDescription:
      "Routine servicing and troubleshooting of ICU/CCU equipment, patient monitors, infusion and syringe pumps, defibrillators, suction machines, medical refrigerators, and temperature controllers.",
    targetAudience: "[Demo: Hospitals, clinics, and medical centers]",
    availability: "[Demo: Regular service on request]",
    instructor: "[Demo: Service technician information]",
    subTopics: {
      "sub-5-1": {
        title: "Hospital & Clinic Medical Equipment Servicing",
        summary:
          "Servicing and troubleshooting for ICU/CCU equipment, patient monitors, infusion and syringe pumps, defibrillators, and suction machines.",
      },
      "sub-5-2": {
        title: "Medical Refrigerators & Temperature Controllers",
        summary:
          "Routine servicing and troubleshooting for medical refrigerators and temperature controllers.",
      },
    },
  },
};

export function getEnglishCategory(category: CategoryItem) {
  const english = englishCategories[category.slug];

  return {
    title: english?.title ?? category.title,
    shortDescription: english?.shortDescription ?? category.shortDescription,
    targetAudience:
      english?.targetAudience ?? category.targetAudienceDummy,
    availability:
      english?.availability ?? category.batchOrAvailabilityDummy,
    instructor: english?.instructor ?? category.instructorDummy,
    subTopics: english?.subTopics ?? {},
  };
}
