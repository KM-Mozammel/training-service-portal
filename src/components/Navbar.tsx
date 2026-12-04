import Link from "next/link";
import { getInstituteMeta } from "@/services/catalogService";

export default async function Navbar() {
  const institute = await getInstituteMeta();

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="প্রধান নেভিগেশন"
        className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4"
      >
        <Link href="/" className="font-bold text-slate-950">
          {institute.name}
        </Link>
        <div className="flex items-center gap-5 text-sm font-medium text-slate-600">
          <Link className="hover:text-emerald-700" href="/">
            কোর্স ও সার্ভিস
          </Link>
          <Link className="hover:text-emerald-700" href="/inquiry">
            যোগাযোগ
          </Link>
        </div>
      </nav>
    </header>
  );
}
