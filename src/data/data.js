import project1 from '@@/FeaturedImages/plan-b.png';
import project2 from '@@/FeaturedImages/plan-b.png';
import project3 from '@@/FeaturedImages/plan-b.png';

// export const navLinks = [
//   { name: 'Featured', href: '/featured', scrollTo: 'featuredProjects' },
//   { name: 'Projects', href: '/projects', scrollTo: 'projects' },
//   { name: 'About', href: '/about', scrollTo: 'about' },
//   { name: 'Resume', href: '/resume', scrollTo: 'resume' },
//   { name: 'Contact', href: '/contact', scrollTo: 'contact' },
// ];
export const navLinks = [
  { name: 'Featured', section: 'featuredProjects' },
  { name: 'Projects', section: 'projects' },
  { name: 'About', section: 'about' },
  { name: 'Resume', section: 'resume' },
  { name: 'Contact', section: 'contact' },
];

export const howIWorkData = {
  title:
    "We'll from ambiguity to impact. I design and build products that move businesses forward.",
  items: [
    {
      title: 'Clarity',
      subtitle: 'Understanding the problem',
      description:
        'I turn messy, unclear problems into shared understanding, so teams align on what actually matters before building.',
    },
    {
      title: 'Decision making',
      subtitle: 'Connecting UX to business',
      description:
        'I connect user insights to business goals, helping teams make confident decisions based on evidence not assumptions.',
    },
    {
      title: 'Problem solving',
      subtitle: 'Execution mindset',
      description:
        'I approach every project as a problem to solve balancing user needs, technical constraints, and real world limitations.',
    },
    {
      title: 'Impact',
      subtitle: 'Outcome focus',
      description:
        'I measure success through outcomes improving usability, increasing engagement, and delivering real business value.',
    },
  ],
};

export const featuredProjects = [
  {
    id: 1,
    title: 'Lumen Finance',
    role: 'Product Design · Frontend',
    year: '2025',
    description:
      'Redesigned a fintech analytics platform serving 200k+ users. Built a unified design system and led migration to a modular React architecture.',
    image: project1,
    tags: ['Figma', 'React', 'TypeScript'],
  },
  {
    id: 2,
    title: 'Aether Travel',
    role: 'Mobile UX · iOS',
    year: '2024',
    description:
      'Crafted an immersive booking experience for a luxury travel brand. End-to-end product design from research to high-fidelity prototypes.',
    image: project2,
    tags: ['UX Research', 'Figma', 'Motion'],
  },
  {
    id: 3,
    title: 'Maison Noir',
    role: 'Brand · E-commerce',
    year: '2024',
    description:
      'A minimal editorial e-commerce experience for an emerging fashion house. Focused on photography, typography, and quiet interactions.',
    image: project3,
    tags: ['Branding', 'Next.js', 'Shopify'],
  },
];
