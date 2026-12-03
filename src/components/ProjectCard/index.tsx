import Image from 'next/image';
import Link from 'next/link';
import { FeaturedProject } from '@/utils/types';
import { motion } from 'framer-motion';
import { articleFadeUpInView } from '@/utils/animation';

type ProjectCardProps = {
  project: FeaturedProject;
};
import { GithubIcon, ExternalIcon } from '../Icons';

const ProjectCard = ({ project }: ProjectCardProps) => {
  if (!project) {
    return <p className="text-gray-500">Project data is unavailable.</p>;
  }

  const { title, role, description, image, tags, liveUrl, repoUrl } = project;

  return (
    <motion.article
      {...articleFadeUpInView}
      className="grid lg:grid-cols-2 max-w-2xl lg:max-w-7xl gap-6 lg:gap-10 mb-10 bg-gray-900 px-3 md:px-6 pt-3 pb-4 md:py-6 rounded-xl"
    >
      <div className="relative aspect-video w-full rounded-xl">
        <Image
          className="object-top-left rounded-sm"
          src={image}
          alt={`${title} preview`}
          fill
          sizes="(max-width: 1024px) 100vw, 640px"
        />
      </div>

      <div className="flex h-full flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-lg tracking-wide text-gray-400 ">{role}</p>
        </div>

        <h1 className="text-xl md:text-2xl lg:text-3xl font-light">{title}</h1>

        <p className="text-light leading-relaxed">{description}</p>

        <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
          {tags.map((tag) => (
            <li key={tag} className="text-sm py-1 text-accent font-semibold">
              {tag}
            </li>
          ))}
        </ul>

        {(liveUrl || repoUrl) && (
          <div className="flex flex-wrap gap-3 pt-2">
            {liveUrl && (
              <Link
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-light/30 px-3 py-1 text-foreground text-sm bg-light/10"
              >
                <ExternalIcon />
                Live site
                <span className="sr-only">(opens in a new tab)</span>
              </Link>
            )}

            {repoUrl && (
              <Link
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-light/30 px-3 py-1 text-foreground text-sm bg-light/10"
              >
                <GithubIcon />
                Source code
                <span className="sr-only">(opens in a new tab)</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default ProjectCard;
