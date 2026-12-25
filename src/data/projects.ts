export const projects = [
  {
    id: 'clave',
    image: '/work/clave.webp',
    width: 1340,
    height: 672,
    title: 'Clave de tu Ser',
    techs: ['Next.js', 'TypeScript', 'PostgreSQL'],
    url: 'https://www.clavedetuser.com/',
  },
  {
    id: 'ludia',
    image: '/work/ludia.webp',
    width: 1430,
    height: 982,
    title: 'LUDIA Chat',
    techs: ['React', 'Hono', 'PostgreSQL'],
    url: null,
  },
  {
    id: 'tutor',
    image: '/work/tutor.webp',
    width: 1100,
    height: 750,
    title: 'Local Portuguese Tutor',
    techs: ['React', 'FastAPI', 'Gemini Live'],
    url: null,
  },
] as const;
