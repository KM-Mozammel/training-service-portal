import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import LocalizedMetadata from "@/components/LocalizedMetadata";
import Navbar from "@/components/Navbar";
import TranslatedText from "@/components/TranslatedText";
import { getInstituteMeta } from "@/services/catalogService";

export async function generateMetadata(): Promise<Metadata> {
  const institute = await getInstituteMeta();
  return {
    title: `যোগাযোগ | ${institute.name}`,
    description:
      "প্রশিক্ষণ, কোর্স বা টেকনিক্যাল সার্ভিস সম্পর্কে সরাসরি যোগাযোগের তথ্য।",
  };
}

export default async function ContactPage() {
  const institute = await getInstituteMeta();
  const phoneDigits = institute.phone.replace(/\D/g, "");
  const whatsappDigits = institute.whatsapp.replace(/\D/g, "");
  const hasPhone = !/[xX]/.test(institute.phone) && phoneDigits.length >= 8;
  const hasWhatsApp =
    !/[xX]/.test(institute.whatsapp) && /^\d{10,15}$/.test(whatsappDigits);
  const hasEmail =
    institute.email.includes("@") && !institute.email.includes("example.com");
  const pageTitle = `যোগাযোগ | ${institute.name}`;
  const pageDescription =
    "প্রশিক্ষণ, কোর্স বা টেকনিক্যাল সার্ভিস সম্পর্কে সরাসরি যোগাযোগের তথ্য।";

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <LocalizedMetadata
        bnTitle={pageTitle}
        enTitle={`Contact | ${institute.name}`}
        bnDescription={pageDescription}
        enDescription="Direct contact information for training, courses, and technical services."
      />
      <Navbar brandName={institute.name} />
      <main className="flex-1">
        <section className="site-hero">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
            <p className="text-sm font-semibold text-emerald-300">
              <TranslatedText bn="যোগাযোগ" en="Contact" />
            </p>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
              <TranslatedText
                bn="আমাদের সাথে যোগাযোগ করুন"
                en="Get in Touch"
              />
            </h1>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              <TranslatedText
                bn="কোর্স, ভর্তি বা টেকনিক্যাল সার্ভিস নিয়ে জানতে নিচের তথ্য ব্যবহার করুন। যোগাযোগের তথ্যগুলো বর্তমানে ডামি।"
                en="Use the details below to ask about courses, admission, or technical services. Contact details are currently demo placeholders."
              />
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:py-16 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-gray-950">
              <TranslatedText
                bn="সরাসরি যোগাযোগের তথ্য"
                en="Direct Contact Information"
              />
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-500">
                  <TranslatedText bn="ফোন" en="Phone" />
                </p>
                {hasPhone ? (
                  <span>

                    <a
                      className="mt-2 inline-block font-semibold text-blue-700 hover:underline"
                      href={`tel:${institute.phone.replace(/[^\d+]/g, "")}`}
                    >
                      {institute.phone}
                    </a>

                    <a
                      className="mt-2 inline-block font-semibold text-blue-700 hover:underline"
                      href="tel:+8801745169761"
                    >
                      +880 1745-169761
                    </a>
                  </span>
                ) : (
                  <p className="mt-2 font-semibold text-gray-900">
                    {institute.phone} (
                    <TranslatedText bn="ডামি নম্বর" en="demo number" />)
                  </p>
                )}
              </div>
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-500">WhatsApp</p>
                {hasWhatsApp ? (
                  <span>
                    <a
                      className="mt-2 inline-block font-semibold text-blue-700 hover:underline"
                      href={`https://wa.me/${whatsappDigits}`}
                      rel="noreferrer"
                      target="_blank"
                    >
                      +{whatsappDigits}
                    </a>

                    <a
                      className="mt-2 inline-block font-semibold text-blue-700 hover:underline"
                      href="https://wa.me/8801745169761"
                      rel="noreferrer"
                      target="_blank"
                    >
                      +8801745169761
                    </a>
                  </span>
                ) : (
                  <p className="mt-2 font-semibold text-gray-900">
                    {institute.whatsapp} (
                    <TranslatedText bn="ডামি নম্বর" en="demo number" />)
                  </p>
                )}
              </div>
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-500">
                  <TranslatedText bn="ইমেইল" en="Email" />
                </p>
                {hasEmail ? (
                  <a
                    className="mt-2 inline-block break-all font-semibold text-blue-700 hover:underline"
                    href={`mailto:${institute.email}`}
                  >
                    {institute.email}
                  </a>
                ) : (
                  <p className="mt-2 font-semibold text-gray-900">
                    {institute.email} (
                    <TranslatedText bn="ডামি ঠিকানা" en="demo address" />)
                  </p>
                )}
              </div>
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-500">
                  <TranslatedText bn="অফিস সময়" en="Office Hours" />
                </p>
                <p className="mt-2 font-semibold text-gray-900">
                  <TranslatedText
                    bn={institute.officeHours}
                    en={institute.officeHoursEn}
                  />
                </p>
              </div>
              <div className="rounded-xl bg-gray-50 p-4 sm:col-span-2">
                <p className="text-sm font-semibold text-gray-500">
                  <TranslatedText bn="ঠিকানা" en="Address" />
                </p>
                <p className="mt-2 font-semibold text-gray-900">
                  <TranslatedText
                    bn={institute.address}
                    en={institute.addressEn}
                  />
                </p>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-2xl bg-blue-700 p-6 text-white sm:p-8">
            <h2 className="text-2xl font-bold">
              <TranslatedText
                bn="ভর্তি বা ইনকোয়ারি করতে চান?"
                en="Ready to inquire or apply?"
              />
            </h2>
            <p className="mt-3 leading-7 text-blue-100">
              <TranslatedText
                bn="আপনার আগ্রহের কোর্স বা সার্ভিস জানিয়ে ইনকোয়ারি পাঠান। ফর্মটি বর্তমানে ডেমো; তথ্য সংরক্ষণ বা পাঠানোর ব্যবস্থা এখনো যুক্ত হয়নি।"
                en="Tell us which course or service interests you. The form is a demo and does not yet save or send submissions."
              />
            </p>
            <Link
              className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 font-semibold text-blue-800 hover:bg-blue-50"
              href="/inquiry"
            >
              <TranslatedText
                bn="ভর্তি / ইনকোয়ারি ফর্ম"
                en="Admission / Inquiry Form"
              />
            </Link>
          </aside>
        </section>
      </main>
      <Footer
        brandName={institute.name}
        tagline={institute.tagline}
        taglineEn={institute.taglineEn}
        phone={institute.phone}
        address={institute.address}
        addressEn={institute.addressEn}
      />
    </div>
  );
}
