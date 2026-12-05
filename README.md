# EcoHaven International

Bilingual institutional website for Fundación EcoHaven International, built with Astro.

## Languages
- Spanish (default): `/`
- English: `/en/`

Visitors choose their language with the manual language selector. The site does not redirect by location or browser language.

## Development
```bash
npm install
npm run dev
```
Open http://localhost:4321.

## Build
```bash
npm run build
npm run preview
```

## Editing content
Homepage and donation page copy lives in `src/i18n/es.ts` and `src/i18n/en.ts`. Inner pages (about, projects, impact, contact) live in `src/pages/[lang]/[slug].astro`.

## Project status
- Field actions on the homepage (1,700 trees in Orito; around 1,000 oak seeds in Neiva) are backed by official letters from Humanitarian Demining Battalion No. 5 (refs. 2025870033468773 and 2025870033153043).
- The Raíces Program is presented as a pilot in preparation: targets are labelled as targets, not results.
- Donation page (`/es/donaciones/`, `/en/donate/`): payment details are shared by WhatsApp; no account numbers are published.
- No tax-benefit claims: the current RUT lists the ordinary income-tax regime (05), not the Special Tax Regime (RTE).
- Pending: real field photos, final municipality of the pilot farms, own-domain email, GA4/GTM install (click events `support_click`, `whatsapp_click`, `donate_whatsapp`, `donate_email`, `email_click` are already emitted).
