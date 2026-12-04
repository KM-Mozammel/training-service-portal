import type { Metadata } from "next";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";
import LocalizedMetadata from "@/components/LocalizedMetadata";
import Navbar from "@/components/Navbar";
import TranslatedText from "@/components/TranslatedText";
import { getAllCategories, getInstituteMeta } from "@/services/catalogService";

export async function generateMetadata(): Promise<Metadata> {
  const meta = await getInstituteMeta();
  return {
    title: `ইনকোয়ারি ও ভর্তি | ${meta.name}`,
    description:
      "কোর্স, ভর্তি বা টেকনিক্যাল সার্ভিস সম্পর্কে জানতে সরাসরি যোগাযোগ করুন।",
  };
}

export default async function InquiryPage() {
  const [categories, meta] = await Promise.all([
    getAllCategories(),
    getInstituteMeta(),
  ]);
  const phoneDigits = meta.phone.replace(/\D/g, "");
  const whatsappDigits = meta.whatsapp.replace(/\D/g, "");
  const hasPhone = !/[xX]/.test(meta.phone) && phoneDigits.length >= 8;
  const hasWhatsApp =
    !/[xX]/.test(meta.whatsapp) && /^\d{10,15}$/.test(whatsappDigits);
  const hasEmail =
    meta.email.includes("@") && !meta.email.includes("example.com");
  const pageTitle = `ইনকোয়ারি ও ভর্তি | ${meta.name}`;
  const pageDescription =
    "কোর্স, ভর্তি বা টেকনিক্যাল সার্ভিস সম্পর্কে জানতে সরাসরি যোগাযোগ করুন।";

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <LocalizedMetadata
        bnTitle={pageTitle}
        enTitle={`Admission & Inquiry | ${meta.name}`}
        bnDescription={pageDescription}
        enDescription="Contact us to ask about courses, admission, or technical services."
      />
      <Navbar brandName={meta.name} />

      <div className="flex-1">
        <section className="site-hero">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <p className="inline-flex rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-1.5 text-sm font-medium text-emerald-200">
              <TranslatedText bn="যোগাযোগ ও ভর্তি" en="Contact & Admission" />
            </p>
            <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
              <TranslatedText
                bn="আপনার পরবর্তী দক্ষতা শেখার যাত্রা শুরু হোক এখান থেকেই"
                en="Start your next skills journey here"
              />
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              <TranslatedText
                bn="কোর্স, ভর্তি কিংবা টেকনিক্যাল সার্ভিস নিয়ে জানতে ফর্ম পূরণ করুন, অথবা নিচের যোগাযোগের মাধ্যমগুলো ব্যবহার করুন।"
                en="Fill out the form to ask about courses, admission, or technical services, or use the contact details below."
              />
            </p>
          </div>
        </section>

        <section
          className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:px-8"
        >
          <div>
            <div className="mb-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-800">
                <TranslatedText bn="ইনকোয়ারি ফর্ম" en="Inquiry Form" />
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                <TranslatedText
                  bn="কীভাবে সহযোগিতা করতে পারি?"
                  en="How can we help?"
                />
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                <TranslatedText
                  bn="আপনার তথ্য ও আগ্রহের বিষয়টি জানান। দ্রুত যোগাযোগের জন্য ফোন নম্বরটি সঠিকভাবে লিখুন।"
                  en="Tell us what you are interested in. Enter your phone number correctly so we can reach you."
                />
              </p>
            </div>
            <InquiryForm categories={categories} />
            <p className="mt-3 text-xs leading-5 text-slate-500">
              <TranslatedText
                bn="নোট: এই ফর্মটি বর্তমানে ডেমো; তথ্য সার্ভারে সংরক্ষণ বা পাঠানো হয় না। সরাসরি যোগাযোগের জন্য পাশের তথ্য ব্যবহার করুন।"
                en="Note: This is a demo form; submissions are not saved or sent. Use the contact details beside it to reach us directly."
              />
            </p>
          </div>

          <aside className="h-fit overflow-hidden rounded-3xl bg-slate-950 text-white shadow-xl shadow-slate-900/10">
            <div className="border-b border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <p className="text-sm font-semibold text-emerald-300">
                <TranslatedText bn="সরাসরি যোগাযোগ" en="Direct Contact" />
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                <TranslatedText
                  bn="কথা বলুন আমাদের সাথে"
                  en="Talk to Our Team"
                />
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                <TranslatedText
                  bn="ফোন, WhatsApp বা ইমেইলে যোগাযোগ করুন। ডামি তথ্যের ক্ষেত্রে সংশ্লিষ্ট লিংক সক্রিয় নয়।"
                  en="Reach us by phone, WhatsApp, or email. Links are disabled when demo contact details are shown."
                />
              </p>
            </div>

            <div className="space-y-1 p-4 sm:p-6">
              <div className="rounded-2xl p-4 transition hover:bg-white/[0.05]">
                <p className="text-xs font-semibold tracking-wide text-slate-400">
                  <TranslatedText bn="ফোন" en="Phone" />
                </p>
                {hasPhone ? (
                  <a
                    className="mt-1 inline-flex text-lg font-semibold text-white hover:text-emerald-300"
                    href={`tel:${meta.phone.replace(/[^\d+]/g, "")}`}
                  >
                    {meta.phone}
                  </a>
                ) : (
                  <p className="mt-1 text-lg font-semibold text-white">
                    {meta.phone}
                    <span className="ml-2 text-xs font-medium text-amber-300">
                      <TranslatedText bn="ডামি নম্বর" en="demo number" />
                    </span>
                  </p>
                )}
              </div>

              <div className="rounded-2xl p-4 transition hover:bg-white/[0.05]">
                <p className="text-xs font-semibold tracking-wide text-slate-400">
                  WhatsApp
                </p>
                {hasWhatsApp ? (
                  <a
                    className="mt-1 inline-flex text-lg font-semibold text-white hover:text-emerald-300"
                    href={`https://wa.me/${whatsappDigits}`}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <TranslatedText
                      bn="WhatsApp-এ মেসেজ দিন"
                      en="Message on WhatsApp"
                    />
                  </a>
                ) : (
                  <p className="mt-1 text-lg font-semibold text-white">
                    {meta.whatsapp}
                    <span className="ml-2 text-xs font-medium text-amber-300">
                      <TranslatedText bn="ডামি নম্বর" en="demo number" />
                    </span>
                  </p>
                )}
              </div>

              <div className="rounded-2xl p-4 transition hover:bg-white/[0.05]">
                <p className="text-xs font-semibold tracking-wide text-slate-400">
                  <TranslatedText bn="ইমেইল" en="Email" />
                </p>
                {hasEmail ? (
                  <a
                    className="mt-1 inline-flex break-all text-lg font-semibold text-white hover:text-emerald-300"
                    href={`mailto:${meta.email}`}
                  >
                    {meta.email}
                  </a>
                ) : (
                  <p className="mt-1 text-lg font-semibold text-white">
                    {meta.email}
                    <span className="ml-2 text-xs font-medium text-amber-300">
                      <TranslatedText bn="ডামি ঠিকানা" en="demo address" />
                    </span>
                  </p>
                )}
              </div>

              <div className="mt-3 grid gap-4 border-t border-white/10 px-4 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-400">
                    <TranslatedText bn="ঠিকানা" en="Address" />
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-200">
                    <TranslatedText bn={meta.address} en={meta.addressEn} />
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-400">
                    <TranslatedText bn="অফিস সময়" en="Office Hours" />
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-200">
                    <TranslatedText
                      bn={meta.officeHours}
                      en={meta.officeHoursEn}
                    />
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>

      <Footer
        brandName={meta.name}
        tagline={meta.tagline}
        taglineEn={meta.taglineEn}
        phone={meta.phone}
        address={meta.address}
        addressEn={meta.addressEn}
      />
    </div>
  );
}
