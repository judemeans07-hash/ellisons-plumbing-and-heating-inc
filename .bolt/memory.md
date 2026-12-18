# Project memory

## Product intent & audience

- Single-page marketing site for Ellison’s Plumbing & Heating Inc., a plumbing service based in West Long Branch, Monmouth County, built from exported React/TSX files; goal is a working Vite preview and compliant, non-exaggerated marketing copy.
- Audience: Monmouth County homeowners needing fast plumbing help, primarily on mobile.

## Brand personality & voice

- Trustworthy, direct, locally focused; claims must stay verifiable and modest — no warranties, license numbers, dollar guarantees, or unverified service-area/property-type claims.

## Visual design & UX direction

- React + TypeScript + Tailwind CSS via Vite; homepage lives in `src/home/page.tsx` with `src/home/components/` (files needed `.tsx` extensions to resolve).
- Hero with stats/trust metrics, top bar, "Our Commitment" section with cards; sticky left column in Commitment is desktop-only (removed on mobile to prevent heading overlap).
- Mobile-first responsive.

## Decisions, constraints & rationale

- 24/7 availability is confirmed by the client: top bar "Licensed Master Plumbers • Call or Text", hero stat "24/7 Service / Fast Local Response", contact/footer hours "Prompt Local Service • 7 Days a Week". Per client, do **not** use "365 days a year" phrasing.
- Business details (client-provided): Business name "Ellison’s Plumbing & Heating Inc."; phone (732) 741-3547 (`tel:`/`sms:+17327413547`); address 8 Locust Ave, West Long Branch, NJ 0744.
- Service area wording (client-corrected): only "Based in West Long Branch, Monmouth County — Serving West Long Branch & Surrounding Monmouth County Neighborhoods" — do **not** list specific neighborhoods (Long Island City, Sunnyside, Woodside, etc.) anywhere (footer, top bar, hero, contact, services intro).
- Services: Residential & Commercial Plumbing, Rapid Drain Cleaning, Shower & Bathtub Clogs, Faucet & Fixture Replacement, Water Heater Repairs & Leak Detection (five service cards).
- Rating badge/metrics: "5.0★ Rated (4 Google Reviews)" — client-provided, replaces old "5-Star Rated" claims.
- Reviews section uses four exact real customer reviews (Wendy I., Orlando H., Ali B., Willie E., all "Verified Customer") — wording must stay intact.
- Review cards simplified: location/service/price tags removed in favor of name + "Verified Customer" label.
- Removed per client (unverified claims): "Co-op & Building Friendly" box; "no hidden fees or surprise surcharges"; "experienced plumbers"; brownstones/commercial storefronts mentions; "doing the job right the first time"; citywide dispatch-team coordination. Replaced with modest wording (upfront estimates, careful, clean work).
- HTML `<title>`: "Fast, Reliable Plumbing | Ellison’s Plumbing & Heating Inc.".
- `website.json` businessName/websiteName updated to match.

## Open questions & assumptions

- "Licensed & Insured" phrasing assumed acceptable; actual license details intentionally omitted from copy.
- Actual full service area beyond West Long Branch is unknown; avoid naming specific neighborhoods unless client confirms.