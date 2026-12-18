import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SERVICE_CATEGORIES } from "@/lib/services";
import { GetListedForm } from "./GetListedForm";

export const metadata: Metadata = {
  title: "Get Your Senior Service Business Listed Free",
  description:
    "Home care agencies, senior move managers, elder law attorneys and home safety installers serving Chicagoland can request a free listing.",
  alternates: { canonical: "/services/get-listed" },
};

export default function GetListedPage() {
  return (
    <Container className="py-8">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-teal-800">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/services" className="hover:text-teal-800">
          Services
        </Link>{" "}
        / Get listed
      </nav>

      <h1 className="mt-2 text-2xl font-bold text-slate-900">Get your business listed, free</h1>
      <div className="mt-2 max-w-2xl space-y-2 text-slate-600">
        <p>
          Families use Chicago Care for Seniors to research care for a parent or spouse. We list local
          businesses that help them in these categories:
        </p>
        <ul className="list-disc pl-5">
          {SERVICE_CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={`/services/${c.slug}`} className="font-medium text-teal-800">
                {c.name}
              </Link>
              : {c.tagline.toLowerCase()}
            </li>
          ))}
        </ul>
        <p>
          Listings are free. We check each business before it appears (for example, an IDPH license for
          home care or ARDC standing for attorneys), and we may edit descriptions for plain language.
        </p>
      </div>

      <div className="mt-6 max-w-2xl">
        <GetListedForm categories={SERVICE_CATEGORIES.map((c) => ({ slug: c.slug, name: c.name }))} />
      </div>
    </Container>
  );
}
