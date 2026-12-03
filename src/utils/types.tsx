import { StaticImageData } from 'next/image';
import type { ComponentType } from 'react';

export type NavLink = {
  name: string;
  section: string;
};

export type FeaturedProject = {
  id: number;
  title: string;
  description: string;
  role: string;
  image: StaticImageData;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
};
export type HowIWorkItem = {
  title: string;
  subtitle: string;
  description: string;
};

export type EducationItem = {
  id: number;
  degree: string;
  school: string;
  logo: StaticImageData;
};

export type ExperienceItem = {
  id: number;
  role: string;
  company?: string;
  location?: string;
  period: string;
  points?: string[];
  summary?: string;
};

export type ResearchProjectItem = {
  id: number;
  title: string;
  context: string;
  description: string;
  tags?: string[];
  link?: { label: string; href: string };
};

export type IconProps = {
  className?: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: ComponentType<IconProps>;
};

export type SkillItem = {
  name: string;
  icon?: ComponentType<{ className?: string; color?: string }>;
  iconColor?: string;
};

export type SkillGroup = {
  category: string;
  items: SkillItem[];
};
