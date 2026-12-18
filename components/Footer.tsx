"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "./Container";
import { SERVICE_CATEGORIES } from "@/lib/services";

export function Footer() {
  const pathname = usePathname();

  if (pathname === "/worksheet" || pathname === "/ebook") return null;

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <Container className="flex flex-col gap-6 py-10 text-sm text-slate-600 sm:flex-row sm:justify-between">
        <div className="max-w-sm">
          <p className="font-semibold text-slate-800">Chicago Care for Seniors</p>
          <p className="mt-2">
            A free directory of assisted living, memory care, and supportive
            living communities across Chicago and the collar counties.
          </p>
          <p className="mt-2">
            <a href="mailto:info@chicagocareforseniors.com" className="hover:text-teal-800">
              info@chicagocareforseniors.com
            </a>
          </p>
          <p className="mt-4">
            Looking for things to do, not care? Our sister site{" "}
            <a href="https://www.chicagoactiveseniors.com/" className="font-medium text-teal-800 hover:underline">
              Chicago Active Seniors
            </a>{" "}
            lists free senior activities, classes and events across Chicagoland.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:flex sm:gap-10">
          <div>
            <p className="font-semibold text-slate-800">Families</p>
            <ul className="mt-2 space-y-2">
              <li>
                <Link href="/search" className="hover:text-teal-800">
                  Find care
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-teal-800">
                  Guides
                </Link>
              </li>
              <li>
                <Link href="/ebook" className="hover:text-teal-800">
                  Free eBook
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-teal-800">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-teal-800">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Local services</p>
            <ul className="mt-2 space-y-2">
              {SERVICE_CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/services/${c.slug}`} className="hover:text-teal-800">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services/get-listed" className="hover:text-teal-800">
                  Get listed free
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Trust</p>
            <ul className="mt-2 space-y-2">
              <li>
                <Link href="/methodology" className="hover:text-teal-800">
                  Methodology
                </Link>
              </li>
              <li>
                <Link href="/founder" className="hover:text-teal-800">
                  Founder
                </Link>
              </li>
              <li>
                <Link href="/medical-disclaimer" className="hover:text-teal-800">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Facilities</p>
            <ul className="mt-2 space-y-2">
              <li>
                <Link href="/list-your-facility" className="hover:text-teal-800">
                  List your facility
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-teal-800">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <div className="border-t border-slate-200 py-4">
        <Container>
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Chicago Care for Seniors. Information on this site is
            provided for general informational purposes only, is not medical advice, and a listing
            is not an endorsement — see our{" "}
            <Link href="/medical-disclaimer" className="underline hover:text-teal-800">
              disclaimer
            </Link>
            . Always verify current license status and details directly with the facility and the
            Illinois Department of Public Health (IDPH).
          </p>
        </Container>
      </div>
    </footer>
  );
}
