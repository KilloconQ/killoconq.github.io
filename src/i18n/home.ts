import type { Locale } from './ui';

/** Long-form home page copy. Short labels live in ui.ts. */
export const home = {
  es: {
    principles: [
      {
        headline: 'Encuentro el problema antes que la tarea.',
        body: 'No recibo tickets. Camino la planta, veo dónde se pierde tiempo y decido qué vale la pena construir.',
      },
      {
        headline: 'Me quedo cuando se rompe.',
        body: 'Despliego lo que escribo y lidio con las consecuencias. Eso cambia cómo diseño desde el principio.',
      },
      {
        headline: 'El sistema sobrevive a la realidad, no al caso feliz.',
        body: 'Internet se cae, un operador se equivoca, un almacén no coincide. Se diseña para eso.',
      },
      {
        headline: 'Uso AI para ir más rápido, no para saber menos.',
        body: 'Trabajo a diario con agentes de código. Sigo siendo el responsable de lo que entra a producción.',
      },
    ],
    side: [
      {
        title: 'Finanzas TDAH',
        tag: 'En obra',
        body: 'Un tracker de finanzas para personas con TDAH: tranquilo y con una pantalla de pánico para los días difíciles.',
        stack: 'React · Vite',
        href: 'https://github.com/KilloconQ/finance-tdah',
      },
      {
        title: 'Tareas TDAH',
        tag: 'A fuego lento',
        body: 'Una app de tareas para reducir la fricción de arrancar, priorizar y mantener el foco.',
        stack: 'SvelteKit · Drizzle',
        href: 'https://github.com/KilloconQ/tdah',
      },
      {
        title: 'Planeador 3D de cocinas',
        tag: 'Trabajo externo',
        body: 'Acomodas módulos, pruebas acabados y sale la cotización, todo en el navegador. Hecho para un cliente.',
        stack: 'React Three Fiber',
      },
      {
        title: 'Planeis',
        tag: 'Herramienta propia',
        body: 'Un CLI para manejar proyectos e issues de un Plane self-hosted desde la terminal.',
        stack: 'Go',
        href: 'https://github.com/KilloconQ/planeis',
      },
    ],
    tools: [
      {
        label: 'Lo que corre en producción',
        items: ['TypeScript', 'Angular · React · Next.js', 'Node.js · NestJS', 'PostgreSQL · Prisma'],
      },
      {
        label: 'Dónde vive',
        items: ['Linux · VPS', 'Docker', 'Supabase · Firebase', 'DNS · secretos · backups'],
      },
      {
        label: 'Cómo lo construyo',
        items: ['Git · GitHub', 'Claude Code', 'Agentes de coding', 'Automatización'],
      },
    ],
    exploring: [
      {
        headline: 'Desarrollo asistido por agentes',
        body: 'Uso Claude Code todos los días. Me interesa menos el modelo y más cómo cambia el rol del que escribe software. Estoy aprendiendo esto en público, no vendiéndolo.',
      },
      {
        headline: 'Herramientas internas que se construyen solas',
        body: 'Automatizar el trabajo manual que todavía queda: reportes, capturas, conciliaciones. Menos gente copiando datos entre pantallas.',
      },
    ],
    outside: {
      headline: 'Toco el bajo en',
      band: 'Bingo at the Casino',
      bandUrl: 'https://www.instagram.com/batcmx/',
      body: 'Dos EPs publicados y más canciones en proceso. Es lo único que hago donde nada se despliega.',
    },
    contact: [
      { label: 'fjc1997v@gmail.com', href: 'mailto:fjc1997v@gmail.com', primary: true },
      { label: 'GitHub', href: 'https://github.com/KilloconQ', primary: false },
    ],
  },
  en: {
    principles: [
      {
        headline: 'I find the problem before the ticket.',
        body: 'Nobody hands me tickets. I walk the plant, see where time is lost, and decide what is worth building.',
      },
      {
        headline: 'I stay when it breaks.',
        body: 'I deploy what I write and deal with the consequences. That changes how I design from the start.',
      },
      {
        headline: 'The system survives reality, not the happy path.',
        body: 'The connection drops, an operator makes a mistake, a warehouse count is off. You design for that.',
      },
      {
        headline: 'I use AI to move faster, not to know less.',
        body: 'I work with coding agents every day. I am still accountable for what reaches production.',
      },
    ],
    side: [
      {
        title: 'ADHD Finance',
        tag: 'In progress',
        body: 'A finance tracker for people with ADHD: calm, with a panic screen for the hard days.',
        stack: 'React · Vite',
        href: 'https://github.com/KilloconQ/finance-tdah',
      },
      {
        title: 'ADHD Tasks',
        tag: 'Slow burn',
        body: 'A task app that lowers the friction of starting, prioritizing and staying focused.',
        stack: 'SvelteKit · Drizzle',
        href: 'https://github.com/KilloconQ/tdah',
      },
      {
        title: '3D kitchen planner',
        tag: 'Outside work',
        body: 'Arrange modules, try finishes and get the quote, all in the browser. Built for a client.',
        stack: 'React Three Fiber',
      },
      {
        title: 'Planeis',
        tag: 'My own tool',
        body: 'A CLI for handling projects and issues on a self-hosted Plane from the terminal.',
        stack: 'Go',
        href: 'https://github.com/KilloconQ/planeis',
      },
    ],
    tools: [
      {
        label: 'What runs in production',
        items: ['TypeScript', 'Angular · React · Next.js', 'Node.js · NestJS', 'PostgreSQL · Prisma'],
      },
      {
        label: 'Where it lives',
        items: ['Linux · VPS', 'Docker', 'Supabase · Firebase', 'DNS · secrets · backups'],
      },
      {
        label: 'How I build it',
        items: ['Git · GitHub', 'Claude Code', 'Coding agents', 'Automation'],
      },
    ],
    exploring: [
      {
        headline: 'Agent-assisted development',
        body: 'I use Claude Code every day. I care less about the model and more about how it changes the job of writing software. I am learning this in public, not selling it.',
      },
      {
        headline: 'Internal tools that build themselves',
        body: 'Automating the manual work that is left: reports, data entry, reconciliations. Fewer people copying numbers between screens.',
      },
    ],
    outside: {
      headline: 'I play bass in',
      band: 'Bingo at the Casino',
      bandUrl: 'https://www.instagram.com/batcmx/',
      body: 'Two EPs out and more songs in progress. It is the only thing I do where nothing gets deployed.',
    },
    contact: [
      { label: 'fjc1997v@gmail.com', href: 'mailto:fjc1997v@gmail.com', primary: true },
      { label: 'GitHub', href: 'https://github.com/KilloconQ', primary: false },
    ],
  },
} as const satisfies Record<Locale, unknown>;
