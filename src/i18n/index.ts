import { es } from './es';
import { en } from './en';

export type Lang = 'es' | 'en';
export const getDict = (lang: Lang = 'es') => (lang === 'en' ? en : es);
export const waLink = (lang: Lang = 'es') => {
  const t = getDict(lang);
  return `https://wa.me/${t.org.whatsapp}?text=${encodeURIComponent(t.org.whatsappText)}`;
};
