export type Lang = 'es' | 'en';

export type RouteKey =
  | 'home' | 'about' | 'team'
  | 'programs' | 'raices' | 'reforestation' | 'education'
  | 'regions' | 'santander' | 'putumayo' | 'huila'
  | 'projects' | 'projectOrito' | 'projectNeiva'
  | 'news' | 'transparency'
  | 'support' | 'sponsor' | 'companies'
  | 'contact' | 'faq' | 'privacy';

/** Foto real (src) o espacio marcado con la foto que falta (need). */
export interface Photo {
  src: string;
  alt: string;
  need: string;
  credit?: string;
}

export type Action =
  | { label: string; to: RouteKey }
  | { label: string; channel: 'whatsapp' | 'email' };

export interface Card {
  title: string;
  text: string;
  to?: RouteKey;
  photo?: Photo;
  meta?: string;
}

export type Block =
  | { kind: 'prose'; title?: string; paragraphs: string[]; photo?: Photo }
  | { kind: 'cards'; title?: string; intro?: string; items: Card[]; tall?: boolean }
  | { kind: 'steps'; title?: string; items: { title: string; text: string }[] }
  | { kind: 'facts'; title?: string; items: { label: string; value: string }[] }
  | { kind: 'people'; title?: string; items: { name: string; role: string; bio?: string; pending?: boolean; photo: Photo }[]; note?: string }
  | { kind: 'docs'; title?: string; items: { label: string; href?: string }[] }
  | { kind: 'faq'; title?: string; items: { q: string; a: string }[] }
  | { kind: 'ladder'; title?: string; items: { amount: string; text: string }[]; note?: string }
  | { kind: 'checks'; title?: string; items: string[] }
  | { kind: 'ways'; title?: string; items: { title: string; text: string; action: Action }[] }
  | { kind: 'projects'; title?: string; only?: RouteKey[] }
  | { kind: 'contact'; title?: string }
  | { kind: 'notice'; text: string }
  | { kind: 'cta'; title: string; text?: string; action: Action }
  | { kind: 'manifesto'; anchor: string; title?: string; headline: string; paragraphs: string[]; principles: { title: string; text: string }[]; closing: string; signature: string };

export interface Page {
  key: RouteKey;
  /** Etiqueta del <title> */
  seoTitle: string;
  description: string;
  eyebrow?: string;
  h1: string;
  lead: string;
  hero: Photo;
  /** Página padre para la miga de pan */
  parent?: RouteKey;
  /** Nombre corto en menú y miga de pan */
  navLabel: string;
  /** Fecha ISO para acciones y noticias */
  date?: string;
  dateLabel?: string;
  place?: string;
  /** noindex mientras falte contenido real */
  noindex?: boolean;
  blocks: Block[];
}

export interface HomeContent {
  seoTitle: string;
  description: string;
  hero: { eyebrow: string; h1: string; lead: string; action: Action; photo: Photo };
  metrics: { value: string; label: string; source: string }[];
  programs: { title: string; intro: string; items: RouteKey[] };
  regions: { title: string; intro: string; items: RouteKey[] };
  field: { title: string; intro: string; all: Action };
  support: { title: string; text: string; action: Action; second: Action };
  /** Frase del manifiesto bajo la portada, con enlace al texto completo en Quiénes somos */
  manifesto: { line: string; linkLabel: string; anchor: string };
}

export interface UiStrings {
  photoPending: string;
  docPending: string;
  docRequestSubject: string;
  download: string;
  home: string;
  menu: string;
  skip: string;
  readMore: string;
  allProjects: string;
  switchLabel: string;
  switchName: string;
  footerAbout: string;
  /** Cierre del manifiesto, en el pie de todas las páginas */
  footerMotto: string;
  footerNav: string;
  footerContact: string;
  footerLegal: string;
  sitemap: string;
  whatsapp: string;
  email: string;
  address: string;
  pendingPerson: string;
  creditPrefix: string;
}
