import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import type { SocialLink } from '@/utils/types';

export const aboutParagraphs: string[] = [
  "I'm Buddhi, a web developer completing a Frontend Developer education at Futuregames, where I build real projects, both solo and in teams, with React, Next.js, Vue, TypeScript, Node.js, and PostgreSQL. I work with Git, test with Jest, and follow agile practices, with a focus on clean component architecture and code that is maintainable.",
  "With almost five years of experience in UX and web development, and a master's degree in Human-Computer Interaction from Umeå University, I bring an HCI background to every build. I start from the user's problem, design a clear solution, and turn it into accessible (WCAG), performant interfaces, from freelance client sites to full-stack products and team projects where I have worked as developer, designer, product owner, and Scrum Master.",
  'My experience as a Software Support Engineer taught me how real users run into problems and how to diagnose them methodically. It shapes how I write code: I think about edge cases, error states, and maintainability from the start.',
  "I'm a fast learner, problem solver, and critical thinker who enjoys breaking down complex problems and questioning assumptions before choosing a solution. I'm also exploring AI agentic development, and I'm open to web development roles across frontend, fullstack, and design-focused positions where I can keep growing with a team.",
];

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Busanz',
    icon: GithubIcon,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/buddhi-sandaruwan/',
    icon: LinkedinIcon,
  },
];
