import Link from "next/link";
import { getInstituteMeta } from "@/services/catalogService";

export default async function Footer() {
  const institute = await getInstituteMeta();

  return (
    <footer className="mt-16 bg-slate-950 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-semibold text-white">{institute.name}</p>
          <p className="mt-2 text-sm">{institute.address}</p>
          <p className="mt-1 text-sm">{institute.officeHours}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <a className="hover:text-white" href={`tel:${institute.phone}`}>
            {institute.phone}
          </a>
          <a className="hover:text-white" href={`mailto:${institute.email}`}>
            {institute.email}
          </a>
          <Link className="hover:text-white" href="/inquiry">
            ইনকোয়ারি পাঠান
          </Link>
        </div>
      </div>
    </footer>
  );
}
