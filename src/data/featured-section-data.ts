import yehego from '@/assets/img/featured-projects/yehego.webp';
import readIt from '@/assets/img/featured-projects/read-it-forum.webp';
import hssScouterna from '@/assets/img/featured-projects/hss-scouterna.webp';
import bilgruppen from '@/assets/img/featured-projects/bilgruppen.webp';
import planb from '@/assets/img/featured-projects/plan-b.webp';
import clMotorsport from '@/assets/img/featured-projects/cl-motorsport.webp';
import { FeaturedProject } from '@/utils/types';

export const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    title: 'Yehego',
    role: 'Fullstack · Freelance',
    description:
      'Business travel SaaS platform product website. Sole contributor, designing and building the full marketing site end to end.',
    image: yehego,
    tags: ['UX Design', 'Next.js', 'TypeScript', 'Business Analyst'],
    liveUrl: 'https://yehego.com/',
    repoUrl: '',
  },
  {
    id: 2,
    title: 'Read IT Forum',
    role: 'Fullstack · Solo project',
    description:
      'Full-stack forum built solo, with Supabase on the back end and a Next.js front end styled with Tailwind and shadcn/ui.',
    image: readIt,
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'shadcn/ui'],
    liveUrl: 'https://read-it-forum.vercel.app/',
    repoUrl: 'https://github.com/Busanz/read_it_forum.git',
  },
  {
    id: 3,
    title: 'HSS Scouterna',
    role: 'Product Owner · UX · Frontend · Scrum Master',
    description:
      'Suggestion website for Hässelby Strands Sjöscoutkår, a central place for community feedback. I led the roadmap, designed accessible interfaces, built the responsive frontend, and ran the agile delivery.',
    image: hssScouterna,
    tags: ['Next.js', 'Accessibility', 'Agile', 'Team project', 'Next i18n'],
    liveUrl: 'https://hss-scouterna.vercel.app/',
    repoUrl: 'https://github.com/Busanz/hss_scouterna.git',
  },
  {
    id: 4,
    title: 'Bilgruppen i Lycksele',
    role: 'Freelance · UX Design · Frontend',
    description:
      'Used car dealership site built in collaboration with webbklar.se. I handled UX design and frontend implementation for browsing inventory, selling a car, and contact flows.',
    image: bilgruppen,
    tags: ['UX Design', 'Next.js', 'Nornordic color palette'],
    liveUrl: 'https://www.bilgruppenlycksele.se/',
  },
  {
    id: 5,
    title: 'Plan-B Rehab & Träning',
    role: 'Freelance · UX Design',
    description:
      'Rehab and performance training clinic site built in collaboration with webbklar.se. I handled UX design for the treatment overview, therapist team, and booking integration.',
    image: planb,
    tags: ['UX Design', 'Booking flow', 'Branding'],
    liveUrl: 'https://www.planb.rehab/',
  },
  {
    id: 6,
    title: 'CL Motorsport',
    role: 'Freelance · UX Design · Frontend',
    description:
      'Personal brand site for F1 journalist Christoffer Lindén, built in collaboration with webbklar.se. I handled UX design for the portfolio, blog, and services sections.',
    image: clMotorsport,
    tags: ['Figma', 'Next.js', 'TypeScript', 'Marketing'],
    liveUrl: 'https://www.christofferlinden.com/',
  },
];
