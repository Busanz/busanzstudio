import {
  EducationItem,
  ExperienceItem,
  ResearchProjectItem,
  SkillGroup,
} from '@/utils/types';

import futuregamesLogo from '@/assets/img/resume-section/futuregames.png';
import umuLogo from '@/assets/img/resume-section/umea-uni.png';
import ucscLogo from '@/assets/img/resume-section/ucsc.jpeg';

export const education: EducationItem[] = [
  {
    id: 1,
    degree: 'Frontend Developer',
    school: 'Futuregames-Stockholm yrkesutbildning (YH)',
    logo: futuregamesLogo,
  },
  {
    id: 2,
    degree: "Master's in Human-Computer Interaction and User Experience",
    school: 'Umeå University',
    logo: umuLogo,
  },
  {
    id: 3,
    degree: 'Bachelor of Information and Communication Technology',
    school: 'University of Colombo (UCSC)',
    logo: ucscLogo,
  },
];

export const experience: ExperienceItem[] = [
  {
    id: 1,
    role: 'Freelance Web Developer and UI/UX Designer',
    location: 'Sweden',
    period: 'August 2022 - Present',
    points: [
      'Delivered end-to-end web products for clients: research, information architecture, wireframes, visual design and prototypes through to a built, deployed product.',
      'Designed and built responsive websites and web applications in React, Next.js, TypeScript and Tailwind CSS, with design choices shaped by technical constraints.',
      'Created web visuals and interface assets, and led workshops to align design with client business goals.',
      'Took full ownership of project lifecycles, from concept through launch and maintenance.',
      'Projects include yehego.com, a solely owned project covering full UX design and development.',
    ],
  },
  {
    id: 2,
    role: 'UX Designer and Frontend Developer',
    company: 'Wacoco AB',
    location: 'Sweden',
    period: 'February 2025 - October 2025',
    points: [
      'Designed user interfaces for B2B SaaS and cloud-based solutions, including dashboards and admin interfaces, in an agile R&D environment, working with developers, backend engineers and stakeholders.',
      'Created user flows, wireframes, mockups and interactive prototypes in Figma, turning product requirements into practical designs.',
      'Ran user research, interviews and usability testing, and used the findings to simplify workflows and improve interaction patterns.',
      'Analysed user behaviour with data insights to guide design decisions.',
      'Used AI-generated assets and tools to explore ideas and shorten design cycles.',
      'Applied WCAG accessibility and responsive design principles across all interfaces.',
      'Produced clear design documentation and worked with developers to keep implementation true to the design.',
    ],
  },
  {
    id: 3,
    role: 'Earlier career: IT Infrastructure and Software Support',
    company: 'MAS Holdings, Virtusa and Scienter Technologies',
    period: 'January 2009 - August 2022',
    summary:
      'Supported servers, networks and end-user systems and worked in software support, which gives me a practical grasp of IT admin workflows, endpoint environments and the people who use them.',
  },
];

export const researchAndProjects: ResearchProjectItem[] = [
  {
    id: 1,
    title: 'HCI Research, VR in Healthcare',
    context: 'Umeå University',
    description:
      'Published research on using 3D spatial data from VR to improve physiotherapeutic assessment.',
    tags: ['Unity', 'C#', 'OpenXR', 'Figma', 'MAXQDA', 'Meta Quest 2', 'HCI'],
    link: {
      label: 'Read the publication',
      href: 'https://umu.diva-portal.org/smash/record.jsf?pid=diva2%3A1907516',
    },
  },
  {
    id: 2,
    title: 'Read IT Forum',
    context: 'Solo fullstack project',
    description:
      'A forum built with Next.js, Supabase, Tailwind CSS and shadcn/ui.',
    tags: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'Tailwind CSS',
      'shadcn/ui',
      'Zod',
      'Tanstack',
    ],
    link: {
      label: 'View live demo',
      href: 'https://read-it-forum.vercel.app/',
    },
  },
  {
    id: 3,
    title: 'ShiftSync',
    context: 'Futuregames graduation project',
    description: 'A shift handover board built in Vue 3.',
    tags: ['Vue 3'],
  },
];

import {
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiTypescript,
  SiTailwindcss,
  SiMui,
  SiShadcnui,
  SiFramer,
  SiNodedotjs,
  SiPostgresql,
  SiSupabase,
  SiJest,
  SiGit,
  SiFigma,
  SiTanstack,
  SiZod,
} from '@icons-pack/react-simple-icons';

export const techSkills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs, iconColor: '#ffffff' },
      { name: 'Vue.js', icon: SiVuedotjs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'MUI', icon: SiMui },
      { name: 'shadcn/ui', icon: SiShadcnui, iconColor: '#ffffff' },
      { name: 'Framer Motion', icon: SiFramer, iconColor: '#ffffff' },
      { name: 'TanStack', icon: SiTanstack },
    ],
  },
  {
    category: 'Backend and data',
    items: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'REST APIs' },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'Supabase', icon: SiSupabase },
      { name: 'Zod', icon: SiZod },
    ],
  },
  {
    category: 'Testing and tooling',
    items: [
      { name: 'Jest', icon: SiJest },
      { name: 'Git', icon: SiGit },
      { name: 'Agile and Scrum' },
    ],
  },
  {
    category: 'Design and UX',
    items: [
      { name: 'Figma', icon: SiFigma },
      { name: 'UX research' },
      { name: 'Accessibility (WCAG)' },
      { name: 'Design systems' },
    ],
  },
  {
    category: 'AI',
    items: [
      { name: 'AI agentic development' },
      { name: 'AI-assisted design workflows' },
    ],
  },
];
