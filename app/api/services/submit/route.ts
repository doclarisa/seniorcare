import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendProviderSubmissionEmail } from "@/lib/email";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import { getServiceCategory } from "@/lib/services";

const optional = z.string().trim().max(300).optional();

const schema = z.object({
  category: z.string(),
  name: z.string().trim().min(2).max(200),
  city: z.string().trim().min(1).max(100),
  serviceArea: optional,
  website: optional,
  phone: optional,
  credentials: optional,
  description: z.string().trim().min(1).max(1200),
  contactName: z.string().trim().min(1).max(200),
  contactEmail: z.string().trim().email(),
  company: z.string().optional(), // honeypot -- must stay empty
});

const SUBMIT_LIMIT = 5;
const SUBMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  const { allowed, retryAfterSeconds } = rateLimit(`services:${ip}`, SUBMIT_LIMIT, SUBMIT_WINDOW_MS);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests. Try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
    );
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  const { company, ...data } = parsed.data;
  if (company) return NextResponse.json({ ok: true }); // honeypot tripped -- pretend success

  const category = getServiceCategory(data.category);
  if (!category) {
    return NextResponse.json({ error: "Please choose a category." }, { status: 400 });
  }

  try {
    const result = await sendProviderSubmissionEmail({
      categoryName: category.name,
      contactEmail: data.contactEmail,
      fields: {
        category: category.name,
        name: data.name,
        city: data.city,
        serviceArea: data.serviceArea,
        website: data.website,
        phone: data.phone,
        credentials: data.credentials,
        description: data.description,
        contactName: data.contactName,
        contactEmail: data.contactEmail,
      },
    });
    if ("error" in result && result.error) throw result.error;
  } catch (err) {
    console.error("[services/submit] email failed", err);
    return NextResponse.json(
      { error: "We couldn't send your submission. Please email info@chicagocareforseniors.com." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
