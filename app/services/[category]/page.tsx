import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SERVICE_CATEGORIES, getServiceCategory, providersFor } from "@/lib/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const c = getServiceCategory(category);
  if (!c) return {};
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: `/services/${c.slug}` },
  };
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default async function ServiceCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const c = getServiceCategory(category);
  if (!c) notFound();

  const providers = providersFor(c.slug);
  const others = SERVICE_CATEGORIES.filter((o) => o.slug !== c.slug);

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
        / {c.name}
      </nav>

      <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
        {c.name} in Chicago and the suburbs
      </h1>
      <div className="mt-3 max-w-3xl space-y-3 text-slate-700">
        {c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="text-xl font-bold text-slate-900">Local {c.name.toLowerCase()}</h2>
        {providers.length === 0 ? (
          <div className="mt-3 max-w-3xl rounded-xl border border-dashed border-slate-300 p-5 text-slate-600">
            <p>
              We&apos;re reviewing local {c.name.toLowerCase()} now and will add them here as each
              one is checked. In the meantime, the checklist below covers what to ask any{" "}
              {c.singular} before you hire.
            </p>
            <p className="mt-2">
              Run a {c.singular} serving Chicagoland?{" "}
              <Link href="/services/get-listed" className="font-semibold text-teal-800">
                Get listed free
              </Link>
              .
            </p>
          </div>
        ) : (
          <>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            Independent businesses, listed free. We are not affiliated with them and earn nothing
            from them.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {providers.map((p) => (
              <article
                key={p.slug}
                id={p.slug}
                className="scroll-mt-20 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Business
                </span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{p.name}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {p.city}
                  {p.serviceArea ? ` · Serves ${p.serviceArea}` : ""}
                </p>
                {p.credentials && <p className="mt-2 text-sm font-medium text-teal-800">{p.credentials}</p>}
                <p className="mt-2 text-sm text-slate-700">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
                  {p.phone && (
                    <a href={`tel:${p.phone.replace(/[^\d+]/g, "")}`} className="text-teal-800">
                      {p.phone}
                    </a>
                  )}
                  {p.website && (
                    <a
                      href={p.website.startsWith("http") ? p.website : `https://${p.website}`}
                      target="_blank"
                      rel="noopener"
                      className="text-teal-800"
                    >
                      Website
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          </>
        )}
        {c.slug === "home-care-agencies" && providers.length > 0 && (
          <p className="mt-3 text-sm text-slate-500">
            Licenses checked against the{" "}
            <a
              href="https://data.illinois.gov/Health-and-Human-Services/IDPH-Home-Services-Agency-Directory/9miz-pbzm"
              target="_blank"
              rel="noopener"
              className="underline hover:text-teal-800"
            >
              IDPH Home Services Agency Directory
            </a>{" "}
            on December 18, 2026 (European Best Care on December 25, 2026).
          </p>
        )}
      </section>

      <Section title={`What ${c.name.toLowerCase()} do`} items={c.whatTheyDo} />
      <Section title={`How to choose a ${c.singular}`} items={c.howToChoose} />
      <Section title="Paying for it" items={c.paying} />

      <section className="mt-8 max-w-3xl">
        <h2 className="text-xl font-bold text-slate-900">Common questions</h2>
        <dl className="mt-3 space-y-4">
          {c.faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-slate-900">{f.q}</dt>
              <dd className="mt-1 text-slate-700">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-8 max-w-3xl text-sm text-slate-500">
        These are independent businesses. Chicago Care for Seniors is not affiliated with any of
        them, and we are not paid by them: no fees, commissions or referral payments. A listing is
        not an endorsement. Always confirm licenses, insurance and pricing directly with the
        business before you hire.
      </p>

      <section className="mt-10 border-t border-slate-200 pt-6">
        <h2 className="text-lg font-bold text-slate-900">Other local services</h2>
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/services/${o.slug}`} className="font-medium text-teal-800 hover:underline">
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate-600">
          Still comparing communities?{" "}
          <Link href="/search" className="font-semibold text-teal-800">
            Search assisted living, memory care and nursing homes
          </Link>
          .
        </p>
      </section>
    </Container>
  );
}
