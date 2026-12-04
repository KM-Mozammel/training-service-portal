import Link from 'next/link';

interface NavbarProps {
  brandName: string;
}

export default function Navbar({ brandName }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="text-base font-bold text-gray-900 sm:text-lg">
          {brandName}
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-gray-700 md:flex">
          <Link href="/" className="hover:text-blue-600">হোম</Link>
          <Link href="/#categories" className="hover:text-blue-600">কোর্স ও সার্ভিস</Link>
          <Link href="/inquiry" className="hover:text-blue-600">ইনকোয়ারি</Link>
        </nav>

        <Link
          href="/#inquiry-section"
          className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 sm:text-sm"
        >
          ইনকোয়ারি করুন
        </Link>
      </div>
    </header>
  );
}