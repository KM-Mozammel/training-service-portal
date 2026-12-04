import Link from 'next/link';
import TranslatedText from '@/components/TranslatedText';

interface FooterProps {
  brandName: string;
  tagline: string;
  taglineEn?: string;
  phone: string;
  address: string;
  addressEn?: string;
}

export default function Footer({
  brandName,
  tagline,
  taglineEn,
  phone,
  address,
  addressEn,
}: FooterProps) {
  return (
    <footer className="border-t border-gray-200 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 className="text-base font-bold text-white">{brandName}</h3>
          <p className="mt-2 text-sm text-gray-400">
            <TranslatedText bn={tagline} en={taglineEn ?? tagline} />
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">
            <TranslatedText bn="কুইক লিংক" en="Quick Links" />
          </h4>
          <ul className="mt-2 space-y-1.5 text-sm">
            <li><Link href="/" className="hover:text-white"><TranslatedText bn="হোমপেজ" en="Home" /></Link></li>
            <li><Link href="/courses" className="hover:text-white"><TranslatedText bn="কোর্স ও সার্ভিস" en="Courses & Services" /></Link></li>
            <li><Link href="/about" className="hover:text-white"><TranslatedText bn="আমাদের সম্পর্কে" en="About Us" /></Link></li>
            <li><Link href="/inquiry" className="hover:text-white"><TranslatedText bn="ভর্তি / ইনকোয়ারি ফর্ম" en="Admission / Inquiry Form" /></Link></li>
            <li><Link href="/contact" className="hover:text-white"><TranslatedText bn="যোগাযোগ" en="Contact" /></Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">
            <TranslatedText
              bn="যোগাযোগ (ডামি তথ্য)"
              en="Contact (Demo Information)"
            />
          </h4>
          <p className="mt-2 text-sm text-gray-400">
            <TranslatedText bn="ঠিকানা:" en="Address:" />{" "}
            <TranslatedText bn={address} en={addressEn ?? address} />
          </p>
          <p className="mt-1 text-sm text-gray-400">
            <TranslatedText bn="ফোন:" en="Phone:" /> {phone}
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {brandName}.{" "}
        <TranslatedText bn="সর্বস্বত্ব সংরক্ষিত।" en="All rights reserved." />
      </div>
    </footer>
  );
}