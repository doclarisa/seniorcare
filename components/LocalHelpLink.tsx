import Link from "next/link";

// Shown on every facility page (both the curated Facility layout and the
// government-data ListingDetail layout) so families comparing a community
// can find movers, home care, elder law and home safety help.
export function LocalHelpLink() {
  return (
    <p className="mt-4 border-t border-slate-200 pt-4 text-sm text-slate-600">
      Planning the move?{" "}
      <Link href="/services" className="font-semibold text-teal-800 hover:underline">
        See local help
      </Link>{" "}
      from move managers, home care agencies and elder law attorneys.
    </p>
  );
}
