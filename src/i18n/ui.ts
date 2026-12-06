export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

export const ui = {
  es: {
    'site.title': 'Fernando Corrales — Webs, hosting y sistemas a medida',
    'site.description':
      'Freelance desde 2022. Hosting, sitios web y sistemas a medida para negocios, con alcance, plazo y precio claros.',
    'nav.services': 'Servicios',
    'nav.work': 'Trabajo',
    'nav.notes': 'Notas',
    'nav.contact': 'Contacto',
    'nav.back': 'Trabajo',
    'nav.menu': 'Abrir menú',
    'nav.available': 'Disponible para proyectos',
    'hero.eyebrow': 'Freelance · desde 2022 · México',
    'hero.line1': 'Webs y sistemas bien hechos,',
    'hero.highlight': 'sin gastar de más.',
    'hero.body':
      'Hosting, sitios web y software a medida para negocios. Alcance, plazo y precio claros antes de empezar.',
    'hero.cta': 'Cuéntame tu proyecto',
    'hero.cta.work': 'Ver trabajo',
    'seq.hint': 'Toca los pads. Cada proyecto tiene su ritmo.',
    'seq.play': 'Play',
    'seq.stop': 'Stop',
    'status.live': 'Operando',
    'status.building': 'En obra',
    'section.services': 'Servicios',
    'section.work': 'Trabajo seleccionado',
    'section.side': 'Otros proyectos',
    'section.process': 'Proceso',
    'section.outside': 'Fuera del código',
    'section.notes': 'Notas',
    'contact.headline': '¿Empezamos?',
    'case.problem': 'El problema',
    'case.built': 'Qué construí',
    'case.decisions': 'Decisiones técnicas',
    'case.broke': 'Dónde se rompió',
    'case.learned': 'Qué aprendí',
    'case.stack': 'Stack',
    'case.context': 'Contexto',
    'case.status': 'Estado',
    'case.period': 'Periodo',
    'case.role': 'Rol',
    'case.users': 'Usuarios',
    'footer.location': 'Fernando Corrales — México',
    'footer.built': 'Astro · analytics sin cookies',
  },
  en: {
    'site.title': 'Fernando Corrales — Websites, hosting and custom systems',
    'site.description':
      'Freelance since 2022. Hosting, websites and custom systems for businesses, with clear scope, timeline and price.',
    'nav.services': 'Services',
    'nav.work': 'Work',
    'nav.notes': 'Notes',
    'nav.contact': 'Contact',
    'nav.back': 'Work',
    'nav.menu': 'Open menu',
    'nav.available': 'Available for projects',
    'hero.eyebrow': 'Freelance · since 2022 · Mexico',
    'hero.line1': 'Websites and systems done right,',
    'hero.highlight': 'without overspending.',
    'hero.body':
      'Hosting, websites and custom software for businesses. Clear scope, timeline and price before we start.',
    'hero.cta': 'Tell me about your project',
    'hero.cta.work': 'See work',
    'seq.hint': 'Tap the pads. Every project has its own rhythm.',
    'seq.play': 'Play',
    'seq.stop': 'Stop',
    'status.live': 'Running',
    'status.building': 'In progress',
    'section.services': 'Services',
    'section.work': 'Selected work',
    'section.side': 'Other projects',
    'section.process': 'Process',
    'section.outside': 'Outside code',
    'section.notes': 'Notes',
    'contact.headline': 'Shall we start?',
    'case.problem': 'The problem',
    'case.built': 'What I built',
    'case.decisions': 'Technical decisions',
    'case.broke': 'Where it broke',
    'case.learned': 'What I learned',
    'case.stack': 'Stack',
    'case.context': 'Context',
    'case.status': 'Status',
    'case.period': 'Period',
    'case.role': 'Role',
    'case.users': 'Users',
    'footer.location': 'Fernando Corrales — Mexico',
    'footer.built': 'Astro · cookieless analytics',
  },
} as const;

export function useTranslations(locale: Locale) {
  return function t(key: keyof (typeof ui)['es']): string {
    return ui[locale][key] ?? ui[DEFAULT_LOCALE][key];
  };
}

/** Prefix a path with the locale. Spanish lives at the root. */
export function localePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+/, '');
  const prefix = locale === DEFAULT_LOCALE ? '/' : `/${locale}/`;
  return `${prefix}${clean}`;
}
