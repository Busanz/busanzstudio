import { StaticImageData } from 'next/image';

export type FeaturedProject = {
  id: number;
  title: string;
  description: string;
  year: string;
  role: string;
  image: StaticImageData;
  tags: string[];
};
