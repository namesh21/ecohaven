import type { Lang, RouteKey } from './types';

export const routes: Record<RouteKey, Record<Lang, string>> = {
  home: { es: '/', en: '/en/' },
  about: { es: '/nosotros/', en: '/en/about/' },
  team: { es: '/nosotros/equipo/', en: '/en/about/team/' },
  programs: { es: '/programas/', en: '/en/programs/' },
  raices: { es: '/programas/raices/', en: '/en/programs/raices/' },
  reforestation: { es: '/programas/reforestacion/', en: '/en/programs/reforestation/' },
  education: { es: '/programas/educacion-ambiental/', en: '/en/programs/environmental-education/' },
  regions: { es: '/territorios/', en: '/en/regions/' },
  santander: { es: '/territorios/santander/', en: '/en/regions/santander/' },
  putumayo: { es: '/territorios/putumayo/', en: '/en/regions/putumayo/' },
  huila: { es: '/territorios/huila/', en: '/en/regions/huila/' },
  projects: { es: '/proyectos/', en: '/en/projects/' },
  projectOrito: { es: '/proyectos/siembra-orito-2025/', en: '/en/projects/orito-planting-2025/' },
  projectNeiva: { es: '/proyectos/semillas-neiva-2025/', en: '/en/projects/neiva-seeds-2025/' },
  news: { es: '/noticias/', en: '/en/news/' },
  transparency: { es: '/transparencia/', en: '/en/transparency/' },
  support: { es: '/apoya/', en: '/en/support/' },
  sponsor: { es: '/apoya/apadrina-una-familia/', en: '/en/support/sponsor-a-family/' },
  companies: { es: '/apoya/empresas/', en: '/en/support/companies/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  faq: { es: '/preguntas-frecuentes/', en: '/en/faq/' },
  privacy: { es: '/politica-de-datos/', en: '/en/privacy-policy/' },
};

export const href = (key: RouteKey, lang: Lang) => routes[key][lang];

/** Menú principal: grupos con submenú, como el de WWF Colombia. */
export const menu: { key: RouteKey; children?: RouteKey[] }[] = [
  { key: 'about', children: ['about', 'team'] },
  { key: 'programs', children: ['raices', 'reforestation', 'education'] },
  { key: 'regions', children: ['santander', 'putumayo', 'huila'] },
  { key: 'news' },
  { key: 'transparency' },
];

export const projectKeys: RouteKey[] = ['projectOrito', 'projectNeiva'];
