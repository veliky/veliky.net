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
      "Евгений Великий — Senior Frontend-разработчик (Vue.js / WordPress) · Барселона",
    description:
      "Senior Frontend-разработчик из Барселоны. Приложения на Vue/Nuxt, разработка на WordPress/WooCommerce, поддержка и оптимизация существующих сайтов.",
  },
  es: {
    lang: "es",
    title:
      "Eugenio Veliky — Senior Frontend Engineer (Vue.js / WordPress) · Barcelona",
    description:
      "Senior Frontend Engineer en Barcelona. Aplicaciones Vue/Nuxt, desarrollo WordPress/WooCommerce, mantenimiento y optimización de sitios existentes.",
  },
};

/** UI chrome strings (section content lives in content collections). */
export const ui: Record<Locale, Record<string, string>> = {
  en: {
    // Visible name — localized everywhere in the UI (SPEC §5/§2).
    name: "Eugene Veliky",
    "hero.subtitle": "Senior Frontend Engineer",
    "hero.location": "Barcelona",
    "hero.availability":
      "Open to full-time roles, contracts and freelance projects",
    "nav.whatIDo": "What I do",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.contacts": "Contacts",
    "section.whatIDo": "What I do",
    "section.experience": "Experience",
    "section.projects": "Projects",
    "section.contacts": "Contacts",
    "cta.getInTouch": "Get in touch",
    "experience.previewAlt": "interface preview",
    "contacts.email": "Email",
    "contacts.whatsapp": "WhatsApp",
    "contacts.linkedin": "LinkedIn",
    "contacts.github": "GitHub",
    "contacts.whatsappText": "Hi Eugene, I'm writing from veliky.net — ",
  },
  ru: {
    name: "Евгений Великий",
    "hero.subtitle": "Senior Frontend-разработчик",
    "hero.location": "Барселона",
    "hero.availability":
      "Открыт к работе в штате, контрактам и фриланс-проектам",
    "nav.whatIDo": "Чем занимаюсь",
    "nav.experience": "Опыт",
    "nav.projects": "Проекты",
    "nav.contacts": "Контакты",
    "section.whatIDo": "Чем занимаюсь",
    "section.experience": "Опыт",
    "section.projects": "Проекты",
    "section.contacts": "Контакты",
    "cta.getInTouch": "Напишите",
    "experience.previewAlt": "превью интерфейса",
    "contacts.email": "Email",
    "contacts.whatsapp": "WhatsApp",
    "contacts.linkedin": "LinkedIn",
    "contacts.github": "GitHub",
    "contacts.whatsappText": "Привет, Eugene! Пишу с veliky.net — ",
  },
  es: {
    name: "Eugenio Veliky",
    "hero.subtitle": "Senior Frontend Engineer",
    "hero.location": "Barcelona",
    "hero.availability":
      "Disponible para puestos full-time, contratos y proyectos freelance",
    "nav.whatIDo": "Qué hago",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.contacts": "Contacto",
    "section.whatIDo": "Qué hago",
    "section.experience": "Experiencia",
    "section.projects": "Proyectos",
    "section.contacts": "Contacto",
    "cta.getInTouch": "Escríbeme",
    "experience.previewAlt": "vista previa de la interfaz",
    "contacts.email": "Email",
    "contacts.whatsapp": "WhatsApp",
    "contacts.linkedin": "LinkedIn",
    "contacts.github": "GitHub",
    "contacts.whatsappText": "Hola Eugene, te escribo desde veliky.net — ",
  },
};

export function t(locale: Locale, key: string): string {
  return ui[locale][key] ?? key;
}
