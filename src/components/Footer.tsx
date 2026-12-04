import Link from 'next/link';

interface FooterProps {
  brandName: string;
  tagline: string;
  phone: string;
  address: string;
}

export default function Footer({ brandName, tagline, phone, address }: FooterProps) {
  return (
    <footer className="border-t border-gray-200 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 className="text-base font-bold text-white">{brandName}</h3>
          <p className="mt-2 text-sm text-gray-400">{tagline}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">কুইক লিংক</h4>
          <ul className="mt-2 space-y-1.5 text-sm">
            <li><Link href="/" className="hover:text-white">হোমপেজ</Link></li>
            <li><Link href="/#categories" className="hover:text-white">কোর্স ও সার্ভিস</Link></li>
            <li><Link href="/inquiry" className="hover:text-white">ভর্তি / ইনকোয়ারি ফর্ম</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">যোগাযোগ (ডামি তথ্য)</h4>
          <p className="mt-2 text-sm text-gray-400">ঠিকানা: {address}</p>
          <p className="mt-1 text-sm text-gray-400">ফোন: {phone}</p>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {brandName}. সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}