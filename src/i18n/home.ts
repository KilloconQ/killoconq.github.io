import type { Locale } from './ui';

/** Long-form home page copy. Short labels live in ui.ts. */
export const home = {
  es: {
    services: [
      {
        tag: 'Hosting',
        title: 'Tu sitio siempre arriba',
        includes: ['Servidor, dominio y SSL', 'Copias de seguridad', 'Aviso si algo falla'],
      },
      {
        tag: 'Webs',
        title: 'Sitios que presentan bien',
        includes: ['Diseño a tu medida', 'Rápido en móvil', 'Fácil de actualizar'],
      },
      {
        tag: 'Sistemas',
        title: 'Software a tu medida',
        includes: ['Hecho para tu proceso', 'Entregas parciales', 'Soporte después'],
      },
    ],
    process: [
      { title: 'Hablamos', body: 'Me cuentas qué necesitas. Sin compromiso.' },
      {
        title: 'Presupuesto cerrado',
        body: 'Alcance, plazo y precio por escrito antes de empezar.',
      },
      { title: 'Entregas parciales', body: 'Ves el avance y apruebas cada etapa.' },
    ],
    side: [
      {
        title: 'CadaQuien',
        tag: 'En obra',
        body: 'Un tracker de finanzas para personas con TDAH: tranquilo y con una pantalla de pánico para los días difíciles.',
        stack: 'React · Vite',
        href: 'https://cadaquien.app',
        logo: '/cadaquien.png',
        linkLabel: 'Abrir la app',
      },
      {
        title: 'Planeis',
        tag: 'Herramienta propia',
        body: 'Un CLI para manejar proyectos e issues de un Plane self-hosted desde la terminal.',
        stack: 'Go',
        href: 'https://github.com/KilloconQ/planeis',
        linkLabel: 'Ver en GitHub',
      },
    ],
    outside: {
      headline: 'Toco el bajo en',
      band: 'Bingo at the Casino',
      bandUrl: 'https://www.instagram.com/batcmx/',
      body: 'Dos EPs publicados y más canciones en proceso. Es lo único que hago donde nada se despliega.',
    },
    contact: [
      { label: 'hola@fernandocorrales.com', href: 'mailto:hola@fernandocorrales.com', primary: true },
      { label: 'GitHub', href: 'https://github.com/KilloconQ', primary: false },
    ],
  },
  en: {
    services: [
      {
        tag: 'Hosting',
        title: 'Your site, always up',
        includes: ['Server, domain and SSL', 'Backups', 'Alerts when something fails'],
      },
      {
        tag: 'Websites',
        title: 'Sites that present you well',
        includes: ['Designed for you', 'Fast on mobile', 'Easy to update'],
      },
      {
        tag: 'Systems',
        title: 'Custom software',
        includes: ['Built around your process', 'Partial deliveries', 'Support afterwards'],
      },
    ],
    process: [
      { title: 'We talk', body: 'You tell me what you need. No commitment.' },
      {
        title: 'Fixed quote',
        body: 'Scope, timeline and price in writing before we start.',
      },
      { title: 'Partial deliveries', body: 'You see progress and approve each stage.' },
    ],
    side: [
      {
        title: 'CadaQuien',
        tag: 'In progress',
        body: 'A finance tracker for people with ADHD: calm, with a panic screen for the hard days.',
        stack: 'React · Vite',
        href: 'https://cadaquien.app',
        logo: '/cadaquien.png',
        linkLabel: 'Open the app',
      },
      {
        title: 'Planeis',
        tag: 'My own tool',
        body: 'A CLI for handling projects and issues on a self-hosted Plane from the terminal.',
        stack: 'Go',
        href: 'https://github.com/KilloconQ/planeis',
        linkLabel: 'View on GitHub',
      },
    ],
    outside: {
      headline: 'I play bass in',
      band: 'Bingo at the Casino',
      bandUrl: 'https://www.instagram.com/batcmx/',
      body: 'Two EPs out and more songs in progress. It is the only thing I do where nothing gets deployed.',
    },
    contact: [
      { label: 'hola@fernandocorrales.com', href: 'mailto:hola@fernandocorrales.com', primary: true },
      { label: 'GitHub', href: 'https://github.com/KilloconQ', primary: false },
    ],
  },
} as const satisfies Record<Locale, unknown>;

