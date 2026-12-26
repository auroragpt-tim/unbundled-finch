# Unbundled Finch — document production & Finch Technologies

A public website and **non-confidential** technical production inquiry experience, built with React 19, TypeScript, Tailwind CSS and Wouter, deployed with Netlify.

## Active public routes

- `/`, `/services`, `/process`, `/about`, `/technologies`, `/projects`: Public company information
- `/contact`: Guided non-confidential technical inquiry (shared Formspree form)
- `/portal`: Guided non-confidential project inquiry (shared Formspree form)
- `/portal/*` legacy routes: Redirect to `/portal` (no user account, secure document portal or billing dashboard is enabled)

## Inquiry design

`src/components/ProductionInquiryForm.tsx` is shared by /contact and /portal. It collects:

1. One primary technical production service (or "not sure").
2. Approximate file count, desired output format, requested timing, and optional *non-confidential* technical summary.
3. Contact name and email, optional organization and phone, preferred reply method, and explicit acknowledgments.
4. A confirmation review before external submission.

The catalog of services and internal technical QC prompts is in `src/lib/productionIntake.ts`. The form **does not** upload files, collect client names or legal narratives as designated fields, create a login, or automatically accept work / commit to deadlines. Do not use it for confidential or privileged information. No localStorage, cookies or draft persistence are added by this form.

### Third-party form destination

Both contact and project inquiries use **one user-provided Formspree form**:

- Contact inquiries → `https://formspree.io/f/mkjrodld`
- Project inquiries → `https://formspree.io/f/mkjrodld`

A `form_source` field distinguishes `Contact page` from `Project intake`. The previous form IDs (`meeeqkyp` and `moejzwne`) are no longer active website destinations. This switch only changes routing for **new** submissions, not previously collected submissions.

Before using live production inquiries, verify ownership, inbox routing, processor terms, privacy notice, data retention and access permissions for the new endpoint. A successful HTTP response is **not** a signed service agreement, deliverable commitment or a secure client-file handoff. The external Formspree account has not been inspected here.

The former /portal/new-request template had an attachment upload input and a different form endpoint. Its TSX and JS components have been retired; old portal paths redirect to the public form.

## Deployment and local development

```bash
npm ci
npm run build
npm run dev
```

The Netlify publish directory is `dist` (see `netlify.toml`). The site must be smoke-tested after the deployment, including both endpoints, responsive step navigation, input validation, no-file-upload restrictions and privacy notice.

## Boundaries

Unbundled Finch provides client-directed technical document production, **not** legal advice, case evaluation, representation or confidential criminal-defense intake. Do not import third-party law-firm sales scripts or request factual details about legal matters on the public website. See `docs/finch-technologies/technical-intake-foundation.md` and the existing Client Integrity & Non-Intervention Policy for principles.

## Future secure production workspace (not implemented)

A secure authenticated document-transfer system would require a threat model, private storage, server-side authorization, encryption, malware/file-type checks, audit logs, retention rules, independent privacy/security review and explicit client instructions. Public Formspree forms are not a substitute.

## Merchant recovery development preview

The `/recovery` route introduces a proposed merchant chargeback recovery service.
The homepage, navigation, pricing and contact pages link to it; existing document
production and Finch Technologies routes and assets remain in place.

- Proposed no upfront fees / no recovery, no recovery service fee; no rate or
  recovery guarantee is published. Terms and eligibility are not finalized.
- Introductory contact only, through the existing public business email
  address. The recovery page has no form, upload, payment, authentication,
  processor API or submission functionality.
- Do not send sensitive merchant, customer or payment data through the public
  website or introductory email. The existing document-production form is
  unchanged and is not a recovery intake channel.
- Recovery Lab remains a sandbox-tested internal prototype.

Preview locally (Node.js 24 recommended):

```powershell
git clone --branch develop/merchant-recovery-preview --single-branch https://github.com/auroragpt-tim/unbundled-finch.git UnbundledFinch-Preview
cd UnbundledFinch-Preview
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

Open the localhost address printed in the terminal, then visit `/recovery`.
No live deploy or merge is authorized by this preview. Before launch, confirm
the legal entity, pricing, eligibility, processor permission, the merchant
agreement and privacy/data-handling process. Existing website Terms (including
their governing-law language) also need owner/legal review before launch.

## Local color studio (development branch only)

Use Node.js and npm, then run:

```powershell
npm ci
npm run theme:preview
```

Open **http://127.0.0.1:5173/**. Choose any of five palettes in the Color
studio toolbar, or select **Compare original**. The recommended hybrid is
the default; switching palettes preserves the current route and form state.
Reloading starts a fresh hybrid preview. Stop the server with Ctrl+C.
The separate standalone judicial survey explorer retains its original design.

The studio runs only in Vite's explicit `theme-preview` development mode,
on loopback. Normal `npm run dev`, production builds, and `npm run preview`
retain the original appearance and do not include the studio. No production
theme is selected by this experiment. No payment or merchant-data features
are added. Do not use real customer data when testing.

### Preview validation

- Chromium: all 12 primary routes, the original and five new palettes at
  320, 390, 768, 1024 and 1440 CSS pixels (360 layout checks; no horizontal
  page overflow). Keyboard palette selection, original reset, mobile
  navigation, recovery FAQ and email-link target checked without submission.
- Automated axe-core WCAG 2/2.1 A/AA checks across the 12 routes and additional
  390px homepage/recovery checks. Dark-panel links and Electric legal-page
  link contrast issues corrected and affected checks passed. Palette-role
  contrast checks use 4.5:1 for regular text and 3:1 for controls.
- Production Vite build passed; its emitted CSS/JS contains no studio UI
  or palette styles. Existing unrelated TypeScript errors in Map, chart
  and resizable components remain; the existing large-bundle warning remains.
- Automated accessibility checks are not a comprehensive accessibility
  certification. No real payment, form submission, or deployment was tested.
