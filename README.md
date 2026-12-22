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

## Structure
Each topic has its own indexable page, with its own URL, title, description, H1, breadcrumbs and hreflang pair. All routes live in `src/data/routes.ts` and are rendered by `src/pages/[...path].astro`.

| Spanish | English |
| --- | --- |
| `/nosotros/`, `/nosotros/equipo/` | `/en/about/`, `/en/about/team/` |
| `/programas/raices/`, `/programas/reforestacion/`, `/programas/educacion-ambiental/` | `/en/programs/...` |
| `/territorios/santander/`, `/territorios/putumayo/`, `/territorios/huila/` | `/en/regions/...` |
| `/proyectos/siembra-orito-2025/`, `/proyectos/semillas-neiva-2025/` | `/en/projects/...` |
| `/noticias/`, `/transparencia/`, `/apoya/`, `/apoya/apadrina-una-familia/`, `/apoya/empresas/` | `/en/news/`, `/en/transparency/`, `/en/support/...` |
| `/contacto/`, `/preguntas-frecuentes/`, `/politica-de-datos/` | `/en/contact/`, `/en/faq/`, `/en/privacy-policy/` |

`/sitemap.xml` and `/robots.txt` are generated at build time. Old `/es/...` URLs redirect in `vercel.json`. Pages marked `noindex` (News and the data policy) stay out of the sitemap until they have real content.

## Editing content
- Page copy: `src/data/es.ts` and `src/data/en.ts` (one `Page` object per page, built from blocks).
- Legal and contact data: `src/data/org.ts`.
- Photos: copy the file to `public/fotos/` and set `src` (and `credit`) on the photo in the content file. Without `src`, the page shows a marked placeholder that says which photo is needed.
- Documents: copy PDFs to `public/documentos/` and set `href` in the Transparency `docs` block.
- Everything still missing is marked with `TODO` in `src/data/`.

## Project status
- Field actions (1,700 trees in Orito; around 1,000 oak seeds in Neiva) are backed by official letters from Humanitarian Demining Battalion No. 5 (refs. 2025870033468773 and 2025870033153043).
- The Raíces Program is presented as a pilot in preparation: targets are labelled as targets, not results.
- Donations: payment details are shared by WhatsApp; no account numbers are published.
- No tax-benefit claims: the current RUT lists the ordinary income-tax regime (05), not the Special Tax Regime (RTE).
- Pending: real field photos, founder and board, municipality of the pilot farms, PDFs, data policy text, own domain and email, GA4/GTM install (click events `support_click`, `whatsapp_click`, `email_click`, `document_download` are already emitted).
