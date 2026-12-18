import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SERVICE_CATEGORIES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Senior Services in Chicagoland: Home Care, Move Managers & Elder Law",
  description:
    "Local help around a senior care decision in Chicago and the suburbs: home care agencies, senior move managers, elder law attorneys and stairlift and home safety installers.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  return (
    <Container className="py-8">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-teal-800">
          Home
        </Link>{" "}
        / Services
      </nav>

      <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Help around a care decision</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Choosing a community is only part of it. These are the local services families in Chicago
        and the suburbs most often need before, during and instead of a move.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SERVICE_CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/services/${c.slug}`}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-teal-800"
          >
            <span className="text-lg font-bold text-slate-900">{c.name}</span>
            <span className="mt-2 text-sm text-slate-600">{c.tagline}</span>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-xl bg-slate-50 p-5">
        <p className="font-semibold text-slate-900">Do you provide one of these services?</p>
        <p className="mt-1 text-sm text-slate-600">
          Listings are free. We review every submission before it appears.
        </p>
        <Link
          href="/services/get-listed"
          className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-teal-800 px-5 text-sm font-semibold text-white hover:bg-teal-900"
        >
          Get your business listed
        </Link>
      </div>
    </Container>
  );
}
