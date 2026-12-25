// Local service providers that families need around a care decision --
// distinct from licensed care facilities (Facility / Listing models), which
// is why they live here rather than in the database. The taxonomy doc says
// to model non-facility care separately; volume is low and every provider
// is reviewed by hand before it appears, so a typed list in code is the
// simplest store that works. Submissions arrive by email
// (app/api/services/submit) and get added to PROVIDERS below once vetted.

export interface ServiceCategory {
  slug: string;
  name: string; // plural, e.g. "Home care agencies"
  singular: string; // e.g. "home care agency"
  tagline: string; // one line for cards and the footer
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  whatTheyDo: string[];
  howToChoose: string[];
  paying: string[];
  faqs: { q: string; a: string }[];
}

export interface ServiceProvider {
  slug: string; // unique within its category; used as the on-page anchor
  category: string; // ServiceCategory.slug
  name: string;
  city: string;
  serviceArea?: string; // e.g. "Cook and DuPage counties"
  phone?: string;
  website?: string;
  description: string; // written or edited by us -- never pasted marketing copy
  credentials?: string; // e.g. "IDPH-licensed home services agency", "NASMM member"
  addedOn: string; // YYYY-MM-DD, used as sitemap lastmod
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "home-care-agencies",
    name: "Home care agencies",
    singular: "home care agency",
    tagline: "Help at home before a move, or instead of one.",
    metaTitle: "Home Care Agencies in Chicago & the Suburbs",
    metaDescription:
      "Find in-home care agencies serving Chicago and the collar counties: personal care, companionship and respite, plus how to check an agency's Illinois license.",
    intro: [
      "Not every family is ready for assisted living, and many never need it. A home care agency sends trained caregivers to help with bathing, dressing, meals, medication reminders and company, a few hours a week or around the clock.",
      "Home care also fills the gap while you research communities, or after a hospital stay when a parent needs extra help for a few weeks.",
    ],
    whatTheyDo: [
      "Personal care: bathing, dressing, toileting and help moving safely around the house.",
      "Homemaking: light housekeeping, laundry, meal preparation and grocery runs.",
      "Companionship and supervision, including for people living with dementia.",
      "Respite, so a family caregiver can take a day, a weekend or a vacation.",
      "Home health (a separate type of agency) adds skilled nursing and therapy ordered by a doctor.",
    ],
    howToChoose: [
      "Check the license. Illinois licenses home services agencies (non-medical care) and home health agencies (skilled care) through the Illinois Department of Public Health. Ask for the license number and confirm it with IDPH.",
      "Ask whether caregivers are employees of the agency or independent contractors. Employees mean the agency handles payroll taxes, insurance and supervision.",
      "Ask how caregivers are screened and trained, and whether they appear on the Illinois Health Care Worker Registry.",
      "Ask about minimum shift lengths, what happens when a caregiver calls in sick, and how quickly the agency can change the schedule.",
      "Get the rate sheet and the service agreement in writing before care starts.",
    ],
    paying: [
      "Most non-medical home care is paid privately. Medicare does not cover ongoing personal or companion care, although it can cover short-term skilled home health after an illness or injury.",
      "Long-term care insurance policies often cover home care; check the elimination period and daily benefit.",
      "Illinois residents 60 and older who qualify financially may get in-home services through the Illinois Department on Aging's Community Care Program. Start with your local Area Agency on Aging.",
      "Veterans and surviving spouses may qualify for VA Pension with Aid and Attendance, which can help pay for in-home care.",
    ],
    faqs: [
      {
        q: "What is the difference between home care and home health?",
        a: "Home care (a 'home services agency' in Illinois) is non-medical help with daily life. Home health is skilled care such as nursing or physical therapy, ordered by a doctor and often covered by Medicare for a limited time.",
      },
      {
        q: "Can home care replace assisted living?",
        a: "Often, yes, especially for someone who mainly needs help with a few daily tasks. Around-the-clock home care usually costs more than assisted living, so families often compare the two once needs grow.",
      },
      {
        q: "How do I check an agency's license in Illinois?",
        a: "Ask the agency for its IDPH license number and verify it with the Illinois Department of Public Health. A licensed agency should give you the number without hesitation.",
      },
    ],
  },
  {
    slug: "senior-move-managers",
    name: "Senior move managers",
    singular: "senior move manager",
    tagline: "Sorting, downsizing, packing and setting up the new place.",
    metaTitle: "Senior Move Managers in Chicago & the Suburbs",
    metaDescription:
      "Senior move managers serving Chicagoland help older adults downsize, sort a lifetime of belongings, pack, move and unpack into assisted living or a smaller home.",
    intro: [
      "Moving out of a family home after 30 or 40 years is rarely just a moving job. A senior move manager plans the whole transition: what to keep, what fits in the new apartment, and what to sell, donate or pass to family.",
      "They work with movers rather than replacing them, and they often set up the new apartment so it feels like home on the first night.",
    ],
    whatTheyDo: [
      "Floor planning: measuring the new apartment and deciding which furniture fits.",
      "Sorting and downsizing at a pace the person moving can manage.",
      "Arranging estate sales, consignment, donation pickups and junk removal.",
      "Packing, coordinating the movers, and unpacking: beds made, pictures hung, the kitchen working.",
      "Clearing out and preparing the old house for sale.",
    ],
    howToChoose: [
      "Illinois does not license senior move managers, so ask about training and memberships. The National Association of Senior & Specialty Move Managers (NASMM) has a code of ethics and requires members to carry insurance.",
      "Ask for proof of liability insurance and whether staff are bonded.",
      "Ask whether they take a commission or referral fee from the movers, estate sale companies or communities they recommend.",
      "Ask for references from families who moved into assisted living or memory care, not just general moves.",
      "Get a written estimate that separates hourly planning and packing fees from mover and disposal costs.",
    ],
    paying: [
      "Senior move management is paid privately, usually by the hour or as a project fee.",
      "Some assisted living communities offer a moving allowance or a partnership discount with a local move manager. Ask the community before you hire.",
      "Proceeds from an estate sale or consignment can offset part of the cost.",
    ],
    faqs: [
      {
        q: "When should we call a senior move manager?",
        a: "As soon as a move date is likely, ideally six to eight weeks ahead. Sorting a long-time family home takes longer than most people expect.",
      },
      {
        q: "Do they help with a move into memory care?",
        a: "Many do, and it is where they help most: setting up a familiar room before the person arrives can make the first days much easier.",
      },
    ],
  },
  {
    slug: "elder-law-attorneys",
    name: "Elder law attorneys",
    singular: "elder law attorney",
    tagline: "Powers of attorney, Medicaid planning and reviewing facility contracts.",
    metaTitle: "Elder Law Attorneys in Chicago & the Suburbs",
    metaDescription:
      "Find elder law attorneys serving Chicagoland for powers of attorney, Illinois Medicaid planning, guardianship and reviewing assisted living or nursing home contracts.",
    intro: [
      "Many of the hardest parts of a care decision are legal ones: who can sign for Mom if she can't, how to pay for a nursing home without leaving Dad with nothing, and what you're agreeing to in an admission contract.",
      "An elder law attorney focuses on exactly these questions. Seeing one before a crisis usually costs less and leaves more options open.",
    ],
    whatTheyDo: [
      "Powers of attorney for property and for health care, so someone you trust can act if you can't.",
      "Medicaid planning, including Illinois' five-year look-back and protections for the spouse who stays at home.",
      "Reviewing assisted living, memory care and nursing home admission agreements before anyone signs.",
      "Guardianship when no power of attorney is in place.",
      "Wills, trusts and planning for a family member with special needs.",
    ],
    howToChoose: [
      "Confirm the attorney is licensed and in good standing with the Illinois Attorney Registration and Disciplinary Commission (ARDC).",
      "Ask what share of their practice is elder law and Medicaid. You want someone who does this every week.",
      "Certified Elder Law Attorney (CELA) is a national certification from the National Elder Law Foundation, and NAELA is the main professional association. Neither is required, but both signal focus.",
      "Ask whether they charge a flat fee or by the hour, and what a first consultation costs.",
    ],
    paying: [
      "Many elder law attorneys charge flat fees for documents such as powers of attorney, and hourly or project fees for Medicaid planning.",
      "Income-eligible older adults may get free legal help through the legal assistance programs funded by Area Agencies on Aging, or through Prairie State Legal Services and Legal Aid Chicago.",
    ],
    faqs: [
      {
        q: "Do I need a lawyer to sign an assisted living contract?",
        a: "Not legally, but a review is worth it. Watch for arbitration clauses, discharge terms and anything that makes a family member personally responsible for the bill.",
      },
      {
        q: "Can a nursing home make me guarantee my parent's bill?",
        a: "Nursing homes that accept Medicare or Medicaid may not require a third party to guarantee payment as a condition of admission. Read carefully before signing as a 'responsible party'.",
      },
      {
        q: "What is the Medicaid look-back?",
        a: "Illinois reviews asset transfers made in the five years before a long-term care Medicaid application. Gifts in that window can delay eligibility, which is why planning early matters.",
      },
    ],
  },
  {
    slug: "home-safety-stairlift-installers",
    name: "Stairlift and home safety installers",
    singular: "stairlift and home safety installer",
    tagline: "Grab bars, ramps and stairlifts for those staying home.",
    metaTitle: "Stairlift & Home Safety Installers in Chicago",
    metaDescription:
      "Find stairlift, grab bar, ramp and walk-in shower installers serving Chicago and the suburbs, plus how to pay for home modifications that help seniors age in place.",
    intro: [
      "A fall at home can turn a plan to stay put into a sudden move. A few well-placed changes, like grab bars, better lighting, a ramp or a stairlift, can make it safer for someone to keep living at home.",
      "These installers focus on aging-in-place work and know which changes matter most.",
    ],
    whatTheyDo: [
      "Stairlifts for straight and curved staircases, new or reconditioned.",
      "Grab bars, shower seats, raised toilets and walk-in or curbless showers.",
      "Wheelchair ramps, vertical platform lifts and wider doorways.",
      "Railings, lighting and home safety assessments.",
    ],
    howToChoose: [
      "Ask whether your city requires a permit. Chicago and many suburbs require permits for ramps and structural work, and a good installer pulls them for you.",
      "Ask for proof of liability insurance and, in Chicago, the contractor's city license.",
      "The Certified Aging-in-Place Specialist (CAPS) credential from the National Association of Home Builders shows training in home modifications for older adults.",
      "For stairlifts, compare the warranty, who services it, and how fast they respond to a breakdown. Ask whether they offer rentals or buy-back if needs change.",
      "An occupational therapist's home assessment can tell you which changes will actually help before you spend money.",
    ],
    paying: [
      "Original Medicare generally does not pay for stairlifts, grab bars or ramps. Some Medicare Advantage plans offer limited home-safety benefits, so check the plan.",
      "Veterans may qualify for the VA's Home Improvements and Structural Alterations (HISA) grant.",
      "Area Agencies on Aging and some municipalities run home-repair or accessibility programs for income-eligible seniors.",
      "Reconditioned or rented stairlifts cost much less than new ones for short-term needs.",
    ],
    faqs: [
      {
        q: "How long does a stairlift installation take?",
        a: "A straight stairlift is often installed in a few hours. Curved stairlifts are custom-built for the staircase and usually take several weeks to arrive.",
      },
      {
        q: "Are grab bars worth installing before anyone has fallen?",
        a: "Yes. Bathrooms combine wet, hard floors with standing up and sitting down, and grab bars anchored into studs are one of the least expensive safety changes you can make.",
      },
    ],
  },
];

// Approved providers only. Add an entry here after reviewing a submission
// (confirm the business exists, check its license or credentials where one
// applies, and rewrite the description in plain language).
export const PROVIDERS: ServiceProvider[] = [
  // Home care agencies: each checked against the IDPH Home Services Agency
  // Directory (data.illinois.gov, updated 2026-11-16) on 2026-12-18.
  // Recheck license expiry dates periodically -- MySolutions expires 2027-01-31.
  {
    slug: "custom-home-care",
    category: "home-care-agencies",
    name: "Custom Home Care",
    city: "Chicago",
    serviceArea: "Chicago and suburbs",
    phone: "(773) 561-4663",
    website: "https://customhomecare.net/",
    description:
      "Nurse-owned and nurse-managed agency offering personal care, companionship and dementia care, hourly or live-in.",
    credentials: "IDPH-licensed home services agency #3000375 (Custom Home Care, LLC)",
    addedOn: "2026-12-18",
  },
  {
    slug: "open-arms-solutions",
    category: "home-care-agencies",
    name: "Open Arms Solutions",
    city: "Chicago",
    serviceArea: "Chicago and the North Shore",
    phone: "(847) 272-4997",
    website: "https://openarmssolutions.com/",
    description:
      "Personal care, dementia and Parkinson's care, respite and help after surgery, on an hourly, live-in or 24-hour basis.",
    credentials: "IDPH-licensed home services agency #3002687 (WWR Home Care, LLC)",
    addedOn: "2026-12-18",
  },
  {
    slug: "intouch-home-care",
    category: "home-care-agencies",
    name: "Intouch Home Care (Lutheran Social Services of Illinois)",
    city: "Cook County",
    phone: "(847) 390-1449",
    website: "https://www.lssi.org/homecare/",
    description:
      "Personal, memory and companion care, respite and household help across Cook County. Visits have a two-hour minimum.",
    credentials: "IDPH-licensed home services agency #3000540 (Lutheran Social Services of Illinois)",
    addedOn: "2026-12-18",
  },
  {
    slug: "mysolutions-lutheran-home",
    category: "home-care-agencies",
    name: "MySolutions (Lutheran Home)",
    city: "Arlington Heights",
    serviceArea: "the Arlington Heights area",
    phone: "(224) 476-0623",
    website: "https://luthhomeliving.org/health-services/home-care/",
    description:
      "Personal and companion care, meals, rides and light housekeeping, hourly, live-in or around the clock.",
    credentials:
      "IDPH-licensed home services agency #3000128 (Lutheran Community Services For The Aged, Inc.)",
    addedOn: "2026-12-18",
  },
  {
    slug: "homewatch-caregivers-naperville",
    category: "home-care-agencies",
    name: "Homewatch CareGivers of Naperville",
    city: "Naperville",
    serviceArea: "Naperville, Aurora, Bolingbrook, Downers Grove, Lisle, Lockport, Plainfield, Wheaton and Woodridge",
    phone: "(331) 214-3272",
    website: "https://www.homewatchcaregivers.com/naperville/",
    description:
      "Personal, dementia and respite care, help recovering after a hospital stay, and care for veterans. Around-the-clock care available.",
    credentials: "IDPH-licensed home services agency #3001543 (EDV Inc.)",
    addedOn: "2026-12-18",
  },
  {
    slug: "home-instead-palos-heights",
    category: "home-care-agencies",
    name: "Home Instead Palos Heights",
    city: "Palos Heights",
    serviceArea: "the southwest suburbs and far Southwest Side, including Oak Lawn, Orland Park, Tinley Park, Beverly and Blue Island",
    phone: "(708) 671-2648",
    website: "https://www.homeinstead.com/340",
    description:
      "Locally owned franchise offering personal, memory and respite care, errands and 24-hour care. Bills long-term care insurance.",
    credentials: "IDPH-licensed home services agency #3000978 (Dahleen, Inc.)",
    addedOn: "2026-12-18",
  },
  {
    slug: "assisting-hands-libertyville",
    category: "home-care-agencies",
    name: "Assisting Hands Libertyville",
    city: "Libertyville",
    serviceArea: "Libertyville, Deerfield, Highland Park, Lake Forest and Mundelein",
    phone: "(847) 558-2228",
    website: "https://assistinghands.com/54",
    description:
      "Personal and companion care, dementia and respite care, and help after surgery, including live-in and 24-hour care.",
    credentials: "IDPH-licensed home services agency #3001566 (Damasius Franchising Inc)",
    addedOn: "2026-12-18",
  },
  // First submission through the get-listed form. License checked in the same
  // IDPH directory on 2026-12-25; it expires 2027-10-31.
  {
    slug: "european-best-care",
    category: "home-care-agencies",
    name: "European Best Care",
    city: "Naperville",
    serviceArea: "Naperville and nearby western suburbs in DuPage and Will counties",
    phone: "(630) 202-2421",
    website: "https://www.europeanbestcare.com/",
    description:
      "Non-medical home care since 2004: personal care, companionship, meals, light housekeeping, respite and dementia care. Hourly, live-in or 24-hour.",
    credentials: "IDPH-licensed home services agency #3001862 (European Best Care Inc.)",
    addedOn: "2026-12-25",
  },
];

export function getServiceCategory(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((c) => c.slug === slug);
}

export function providersFor(categorySlug: string): ServiceProvider[] {
  return PROVIDERS.filter((p) => p.category === categorySlug).sort((a, b) => a.name.localeCompare(b.name));
}

// The optional "Listed on" link shown after submission lives in
// app/services/get-listed/GetListedForm.tsx. It is never a condition of
// listing: requiring a link in exchange for a listing is a link scheme under
// Google's spam policies and would put this site at risk.
