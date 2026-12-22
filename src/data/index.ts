import type { Lang, Page, RouteKey } from './types';
import * as es from './es';
import * as en from './en';

export const content = { es, en } as const;
export const getContent = (lang: Lang) => content[lang];
export const getPage = (lang: Lang, key: RouteKey): Page | undefined => content[lang].pages.find((p) => p.key === key);
export const waLink = (lang: Lang) => {
  const text = lang === 'en' ? 'Hello, I would like to support the EcoHaven International Foundation.' : 'Hola, quiero apoyar a la Fundación EcoHaven International.';
  return `https://wa.me/573102969949?text=${encodeURIComponent(text)}`;
};
export const mailLink = (lang: Lang) => `mailto:ecohaveninternational@gmail.com?subject=${encodeURIComponent(lang === 'en' ? 'Supporting EcoHaven' : 'Quiero apoyar a EcoHaven')}`;
