# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary Users**:
  - Adults with learning disabilities, autism, and mental health needs seeking person-centred domiciliary care or supported living in Oldham and Greater Manchester.
  - Family members and unpaid carers evaluating care continuity, cultural/language support, safeguarding, and daily quality of life.
  - Local authority social workers, NHS Continuing Healthcare (CHC) leads, and care commissioners arranging referrals and specialist care packages.
  - Prospective Support Workers and Senior Carers applying for values-based care roles.

## Product Purpose

Support to Lead's public web presence communicates our CQC-registered domiciliary care and supported living services, showcases real person-centred outcomes and community life, offers an accessible Easy Read experience for people with learning disabilities, and converts referrals, family enquiries, feedback, and values-based care applications.

## Positioning

- **Permanent Familiar Care Teams**: Dedicated support teams carefully matched and suited to each individual's routines, interests, and languages (including fluent Urdu, Punjabi, and Bangla speakers), rather than rotating agency staff.
- **Clinical Lead Oversight**: Direct hands-on supervision by a Registered Clinical Lead for Positive Behavioural Support (PBS), STOMP medication reduction reviews, dysphagia, and specialist health needs.
- **Regulated Quality**: CQC Registered and Rated **Good** (Location ID `1-9038273112`).

## Operating Context

- Registered office: Suite 2, Earl Business Centre, Dowry Street, Oldham, OL8 2PF.
- Direct contact telephone: `07738 549752` (`tel:07738549752`); email: `admin@supporttolead.co.uk`.
- Supports multi-mode accessibility directly in-page: Text Size (`normal` / `large` / `xlarge`), High Contrast mode, and a whole-site **Easy Read** toggle translating copy and visuals into plain English with dedicated illustrations.

## Capabilities and Constraints

- Client-side React + Vite SPA styled with Tailwind CSS v4 and shadcn/ui primitives.
- Multi-view single-page navigation (`Home`, `Our Mission`, `Why Choose Us`, `Case Studies`, `Feedback`, `Working With Us`, `FAQ`, `Contact`, `About`) plus persistent referral dialog (`ReferralModal`).
- No backend database or live submission endpoint is wired yet: enquiry, referral, feedback, and job application forms provide immediate client-side validation and confirmation UI.
- Preserve all verified copy, CQC details (`1-9038273112`, Rating: `Good`), partner organisations, 6 Core Values, and community photographs in `public/assets/aistudio/` and `src/assets/`.

## Brand Commitments

- Brand name: **Support to Lead** (initials/mark: geometric SVG logo in `STLLogo`).
- Partner network (10 organisations featured in `OurPartnersSection`): Manchester People First, Greater Manchester Autism Consortium, Skills for Care, Greater Manchester Integrated Care Partnership, Dementia Toolkit, ADASS, Pathways Associates, NWTDT, Oliver's Campaign, Fatima Women's Association.
- Footer must continue displaying the Care Quality Commission (CQC) `Good` rating alongside Location ID `1-9038273112`.
- Top utility bar displays `Domiciliary Care & Supported Living` cleanly on the left without CQC rating or location subtext.

## Product Principles

1. **Dignity & Accessibility First**: Every primary flow must be legible and navigable in plain English (Easy Read), enlarged text sizes, high-contrast tokens, and keyboard navigation.
2. **Evidence Over Claims**: Ground trust in verifiable case studies (STOMP, Oldham Leisure Centre hydrotherapy, communication dictionaries, bilingual matching) and 100% Annual Quality Assurance Survey metrics.
3. **Human Warmth With Clinical Rigour**: Balance joyful community photography with calm, authoritative typography and transparent clinical/safeguarding standards.

## Accessibility & Inclusion

- Built-in Text Size (`A`, `A+`, `A++`), **Easy Read ON/OFF**, and **High Contrast** toggles.
- `prefers-reduced-motion` honoured across GSAP ScrollTrigger, Motion animations, and CSS keyframes.
- WCAG AA minimum 4.5:1 body contrast, visible keyboard focus rings (`:focus-visible`), and minimum 24x24 CSS px interactive targets.
