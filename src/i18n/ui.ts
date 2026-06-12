import type { Locale } from "./config";

/**
 * Per-locale page metadata. SPEC §10: title/description are localized for each
 * version, not copies of the English. Placeholder copy — refine later.
 */
interface Meta {
  /** <html lang> value. */
  lang: string;
  title: string;
  description: string;
}

export const meta: Record<Locale, Meta> = {
  en: {
    lang: "en",
    title:
      "Eugene Veliky — Senior Frontend Engineer (Vue.js / WordPress) · Barcelona",
    description:
      "Senior Frontend Engineer in Barcelona. Vue/Nuxt applications, WordPress/WooCommerce development, support and optimization of existing sites.",
  },
  ru: {
    lang: "ru",
    title:
      "Eugene Veliky — Senior Frontend-разработчик (Vue.js / WordPress) · Барселона",
    description:
      "Senior Frontend-разработчик из Барселоны. Приложения на Vue/Nuxt, разработка на WordPress/WooCommerce, поддержка и оптимизация существующих сайтов.",
  },
  es: {
    lang: "es",
    title:
      "Eugene Veliky — Senior Frontend Engineer (Vue.js / WordPress) · Barcelona",
    description:
      "Senior Frontend Engineer en Barcelona. Aplicaciones Vue/Nuxt, desarrollo WordPress/WooCommerce, mantenimiento y optimización de sitios existentes.",
  },
};

/** UI strings used in section placeholders. Refine when real content lands. */
export const ui: Record<Locale, Record<string, string>> = {
  en: {
    "hero.subtitle": "Senior Frontend Engineer",
    "hero.location": "Barcelona",
    "hero.availability":
      "Open to full-time roles, contracts and freelance projects",
    "nav.whatIDo": "What I do",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.music": "Music",
    "nav.contacts": "Contacts",
    "section.whatIDo": "What I do",
    "section.experience": "Experience",
    "section.projects": "Projects",
    "section.music": "Music",
    "section.contacts": "Contacts",
    placeholder: "Content coming soon.",
  },
  ru: {
    "hero.subtitle": "Senior Frontend-разработчик",
    "hero.location": "Барселона",
    "hero.availability":
      "Открыт к работе в штате, контрактам и фриланс-проектам",
    "nav.whatIDo": "Чем занимаюсь",
    "nav.experience": "Опыт",
    "nav.projects": "Проекты",
    "nav.music": "Музыка",
    "nav.contacts": "Контакты",
    "section.whatIDo": "Чем занимаюсь",
    "section.experience": "Опыт",
    "section.projects": "Проекты",
    "section.music": "Музыка",
    "section.contacts": "Контакты",
    placeholder: "Контент скоро появится.",
  },
  es: {
    "hero.subtitle": "Senior Frontend Engineer",
    "hero.location": "Barcelona",
    "hero.availability":
      "Disponible para puestos full-time, contratos y proyectos freelance",
    "nav.whatIDo": "Qué hago",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.music": "Música",
    "nav.contacts": "Contacto",
    "section.whatIDo": "Qué hago",
    "section.experience": "Experiencia",
    "section.projects": "Proyectos",
    "section.music": "Música",
    "section.contacts": "Contacto",
    placeholder: "Contenido próximamente.",
  },
};

export function t(locale: Locale, key: string): string {
  return ui[locale][key] ?? key;
}
