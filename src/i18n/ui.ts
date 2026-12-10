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
      "Eugene Veliky - Senior Full-Stack Engineer (React, Vue, TypeScript) · Barcelona",
    description:
      "Senior Full-Stack Engineer in Barcelona with about 10 years of experience. Full-stack web apps with React, TypeScript, Vue/Nuxt and Supabase, plus Telegram and WhatsApp automation.",
  },
  ru: {
    lang: "ru",
    title:
      "Евгений Великий - Senior Full-Stack разработчик (React, Vue, TypeScript) · Барселона",
    description:
      "Senior full-stack разработчик из Барселоны, около 10 лет опыта. Full-stack веб-приложения на React, TypeScript, Vue/Nuxt и Supabase, автоматизация и боты для Telegram и WhatsApp.",
  },
  es: {
    lang: "es",
    title:
      "Eugenio Veliky - Senior Full-Stack Engineer (React, Vue, TypeScript) · Barcelona",
    description:
      "Senior Full-Stack Engineer en Barcelona con unos 10 años de experiencia. Aplicaciones web full-stack con React, TypeScript, Vue/Nuxt y Supabase, y automatización y bots para Telegram y WhatsApp.",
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
    "nav.home": "Home",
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
    "nav.profile": "Profile",
    "nav.whatIDo": "What I do",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "section.whatIDo": "What I do",
    "section.experience": "Experience",
    "section.projects": "Projects",
    "cta.getInTouch": "Get in touch",
    "cta.message": "Message",
    "presence.offline": "Offline",
    "contacts.email": "Email",
    "contacts.whatsapp": "WhatsApp",
    "contacts.linkedin": "LinkedIn",
    "contacts.github": "GitHub",
    "contacts.whatsappText": "Hi Eugene, I'm writing from veliky.net — ",
    "hero.about":
      "I build web products end to end: React/TypeScript and Vue/Nuxt on the front, Node.js, Supabase and Postgres on the back. I ship apps to the App Store and Google Play and build Telegram and WhatsApp automations.",
    "experience.intro": "Making websites since 2008.",
    "experience.readMore": "Read more >>",
    "experience.all": "All experience >>",
    "experience.back": "<< All experience",
    "experience.done": "What I did",
    "experience.stack": "Stack",
    "experience.projects": "Projects",
    "projects.featured": "Projects",
    "projects.allPets": "All projects >>",
    "projects.title": "Projects",
    "projects.intro":
      "Everything I have built: projects for employers and clients, and my own pet projects.",
    "projects.workTitle": "Work projects",
    "projects.workIntro":
      "Built as part of a job, grouped by employer (newest first). Each heading leads to the employer page.",
    "projects.employerPage": "Employer page >>",
    "projects.petTitle": "Pet projects",
    "projects.petIntro": "Things I built for myself, outside of work.",
    "projects.archived": "Archived",
    "projects.archivedTitle":
      "Snapshot on web.archive.org: the site is no longer online",
    "projects.screenshot": "Screenshot of {title}",
    "projects.work": "Work",
    "projects.pet": "Pet project",
    "page.experience.title":
      "Experience - Eugene Veliky, Senior Full-Stack Engineer",
    "page.experience.description":
      "Where Eugene Veliky has worked since 2015: companies, roles, stacks and the projects built there.",
    "page.employer.title": "{company}: {role} - Eugene Veliky",
    "page.projects.title": "Projects - Eugene Veliky",
    "page.projects.description":
      "Projects by Eugene Veliky: web apps and sites built for employers and clients, plus pet projects such as a 24/7 online radio, a Spanish verb trainer and a Chrome extension.",
    "leave.title": "You're leaving veliky.net",
    "leave.text": "This link opens another site:",
    "leave.continue": "Continue",
    "leave.cancel": "Cancel",
  },
  ru: {
    name: "Евгений Великий",
    "hero.portraitAlt": "Портрет Евгения Великого в стиле ASCII-арта",
    "nav.label": "Разделы",
    "nav.menu": "Меню",
    "nav.home": "Главная",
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
    "nav.profile": "Профиль",
    "nav.whatIDo": "Чем занимаюсь",
    "nav.experience": "Опыт",
    "nav.projects": "Проекты",
    "section.whatIDo": "Чем занимаюсь",
    "section.experience": "Опыт",
    "section.projects": "Проекты",
    "cta.getInTouch": "Написать",
    "cta.message": "Написать",
    "presence.offline": "Оффлайн",
    "contacts.email": "Email",
    "contacts.whatsapp": "WhatsApp",
    "contacts.linkedin": "LinkedIn",
    "contacts.github": "GitHub",
    "contacts.whatsappText": "Привет, Eugene! Пишу с veliky.net — ",
    "hero.about":
      "Делаю веб-продукты целиком: фронтенд на React/TypeScript и Vue/Nuxt, бэкенд на Node.js, Supabase и Postgres. Выпускаю приложения в App Store и Google Play, делаю автоматизации для Telegram и WhatsApp.",
    "experience.intro": "Делаю сайты с 2008 года.",
    "experience.readMore": "Подробнее >>",
    "experience.all": "Весь опыт >>",
    "experience.back": "<< Весь опыт",
    "experience.done": "Что делал",
    "experience.stack": "Стек",
    "experience.projects": "Проекты",
    "projects.featured": "Проекты",
    "projects.allPets": "Все проекты >>",
    "projects.title": "Проекты",
    "projects.intro":
      "Всё, что я сделал: проекты для работодателей и клиентов и мои собственные пет-проекты.",
    "projects.workTitle": "Рабочие проекты",
    "projects.workIntro":
      "Сделаны в рамках работы, сгруппированы по работодателям (сначала новые). Заголовок ведёт на страницу места работы.",
    "projects.employerPage": "Страница работодателя >>",
    "projects.petTitle": "Пет-проекты",
    "projects.petIntro": "То, что я делал для себя, вне работы.",
    "projects.archived": "В архиве",
    "projects.archivedTitle":
      "Снимок на web.archive.org: сайт больше не работает",
    "projects.screenshot": "Скриншот: {title}",
    "projects.work": "Работа",
    "projects.pet": "Пет-проект",
    "page.experience.title":
      "Опыт - Евгений Великий, Senior Full-Stack разработчик",
    "page.experience.description":
      "Где работал Евгений Великий с 2015 года: компании, роли, стек и проекты.",
    "page.employer.title": "{company}: {role} - Евгений Великий",
    "page.projects.title": "Проекты - Евгений Великий",
    "page.projects.description":
      "Проекты Евгения Великого: веб-приложения и сайты для работодателей и клиентов, а также пет-проекты: онлайн-радио 24/7, тренажёр испанских глаголов, расширение для Chrome.",
    "leave.title": "Вы покидаете veliky.net",
    "leave.text": "Эта ссылка ведёт на другой сайт:",
    "leave.continue": "Перейти",
    "leave.cancel": "Отмена",
  },
  es: {
    name: "Eugenio Veliky",
    "hero.portraitAlt": "Retrato de Eugenio Veliky en arte ASCII",
    "nav.label": "Secciones",
    "nav.menu": "Menú",
    "nav.home": "Inicio",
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
    "nav.profile": "Perfil",
    "nav.whatIDo": "Qué hago",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "section.whatIDo": "Qué hago",
    "section.experience": "Experiencia",
    "section.projects": "Proyectos",
    "cta.getInTouch": "Escríbeme",
    "cta.message": "Escríbeme",
    "presence.offline": "Offline",
    "contacts.email": "Email",
    "contacts.whatsapp": "WhatsApp",
    "contacts.linkedin": "LinkedIn",
    "contacts.github": "GitHub",
    "contacts.whatsappText": "Hola Eugene, te escribo desde veliky.net — ",
    "hero.about":
      "Creo productos web de principio a fin: React/TypeScript y Vue/Nuxt en el frontend, Node.js, Supabase y Postgres en el backend. Publico aplicaciones en App Store y Google Play y creo automatizaciones para Telegram y WhatsApp.",
    "experience.intro": "Hago sitios web desde 2008.",
    "experience.readMore": "Leer más >>",
    "experience.all": "Toda la experiencia >>",
    "experience.back": "<< Toda la experiencia",
    "experience.done": "Qué hice",
    "experience.stack": "Stack",
    "experience.projects": "Proyectos",
    "projects.featured": "Proyectos",
    "projects.allPets": "Todos los proyectos >>",
    "projects.title": "Proyectos",
    "projects.intro":
      "Todo lo que he construido: proyectos para empleadores y clientes, y mis proyectos personales.",
    "projects.workTitle": "Proyectos de trabajo",
    "projects.workIntro":
      "Hechos como parte de un empleo, agrupados por empresa (los más recientes primero). Cada encabezado lleva a la página de la empresa.",
    "projects.employerPage": "Página de la empresa >>",
    "projects.petTitle": "Proyectos personales",
    "projects.petIntro": "Lo que he hecho para mí, fuera del trabajo.",
    "projects.archived": "Archivado",
    "projects.archivedTitle":
      "Captura en web.archive.org: el sitio ya no está en línea",
    "projects.screenshot": "Captura de {title}",
    "projects.work": "Trabajo",
    "projects.pet": "Proyecto personal",
    "page.experience.title":
      "Experiencia - Eugenio Veliky, Senior Full-Stack Engineer",
    "page.experience.description":
      "Dónde ha trabajado Eugenio Veliky desde 2015: empresas, puestos, stack y los proyectos que hizo allí.",
    "page.employer.title": "{company}: {role} - Eugenio Veliky",
    "page.projects.title": "Proyectos - Eugenio Veliky",
    "page.projects.description":
      "Proyectos de Eugenio Veliky: aplicaciones y webs hechas para empleadores y clientes, y proyectos personales como una radio online 24/7, un entrenador de verbos en español y una extensión de Chrome.",
    "leave.title": "Vas a salir de veliky.net",
    "leave.text": "Este enlace abre otro sitio:",
    "leave.continue": "Continuar",
    "leave.cancel": "Cancelar",
  },
};

/** UI string; `{name}` placeholders are filled from `vars`. */
export function t(
  locale: Locale,
  key: string,
  vars: Record<string, string> = {},
): string {
  const s = ui[locale][key] ?? key;
  return s.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);
}
