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
      "Eugene Veliky — Senior Full-Stack Engineer (React, Vue, TypeScript) · Barcelona",
    description:
      "Senior Full-Stack Engineer in Barcelona with about 10 years of experience. Full-stack web apps with React, TypeScript, Vue/Nuxt and PHP, plus Telegram and WhatsApp automation.",
  },
  ru: {
    lang: "ru",
    title:
      "Евгений Великий — Senior Full-Stack разработчик (React, Vue, TypeScript) · Барселона",
    description:
      "Senior full-stack разработчик из Барселоны, около 10 лет опыта. Full-stack веб-приложения на React, TypeScript, Vue/Nuxt и PHP, автоматизация и боты для Telegram и WhatsApp.",
  },
  es: {
    lang: "es",
    title:
      "Eugenio Veliky — Senior Full-Stack Engineer (React, Vue, TypeScript) · Barcelona",
    description:
      "Senior Full-Stack Engineer en Barcelona con unos 10 años de experiencia. Aplicaciones web full-stack con React, TypeScript, Vue/Nuxt y PHP, y automatización y bots para Telegram y WhatsApp.",
  },
};

/** UI chrome strings (section content lives in content collections). */
export const ui: Record<Locale, Record<string, string>> = {
  en: {
    // Visible name — localized everywhere in the UI (SPEC §5/§2).
    name: "Eugene Veliky",
    "hero.portraitAlt": "Portrait of Eugene Veliky in ASCII art",
    "nav.label": "Sections",
    "nav.menu": "Menu",
    "lang.label": "Language",
    "theme.label": "Theme",
    "theme.system": "System theme",
    "theme.light": "Light theme",
    "theme.dark": "Dark theme",
    "projects.more": "More",
    "hero.subtitle": "Senior Full-Stack Engineer",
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
    "contacts.email": "Email",
    "contacts.whatsapp": "WhatsApp",
    "contacts.linkedin": "LinkedIn",
    "contacts.github": "GitHub",
    "contacts.whatsappText": "Hi Eugene, I'm writing from veliky.net — ",
  },
  ru: {
    name: "Евгений Великий",
    "hero.portraitAlt": "Портрет Евгения Великого в стиле ASCII-арта",
    "nav.label": "Разделы",
    "nav.menu": "Меню",
    "lang.label": "Язык",
    "theme.label": "Тема",
    "theme.system": "Системная тема",
    "theme.light": "Светлая тема",
    "theme.dark": "Тёмная тема",
    "projects.more": "Подробнее",
    "hero.subtitle": "Senior Full-Stack разработчик",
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
    "contacts.email": "Email",
    "contacts.whatsapp": "WhatsApp",
    "contacts.linkedin": "LinkedIn",
    "contacts.github": "GitHub",
    "contacts.whatsappText": "Привет, Eugene! Пишу с veliky.net — ",
  },
  es: {
    name: "Eugenio Veliky",
    "hero.portraitAlt": "Retrato de Eugenio Veliky en arte ASCII",
    "nav.label": "Secciones",
    "nav.menu": "Menú",
    "lang.label": "Idioma",
    "theme.label": "Tema",
    "theme.system": "Tema del sistema",
    "theme.light": "Tema claro",
    "theme.dark": "Tema oscuro",
    "projects.more": "Más información",
    "hero.subtitle": "Senior Full-Stack Engineer",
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
