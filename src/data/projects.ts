export interface ProjectItem {
  id: string;
  techs: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  image?: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'clave',
    techs: ['Next.js', 'Prisma', 'NextAuth', 'Resend'],
    featured: true,
    image: '/clavedetuser.png',
    liveUrl: 'https://www.clavedetuser.com/',
  },
  {
    id: 'otraAppFutbol',
    techs: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    featured: true,
    image: '/otraappdefutbol.png',
  },
  {
    id: 'aiMath',
    techs: ['Angular', 'Anthropic API', 'OpenAI API'],
    githubUrl: 'https://github.com/diegoremi/tesis_ai_math_app',
  },
];
