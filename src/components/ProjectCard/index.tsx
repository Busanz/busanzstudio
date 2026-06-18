import Image from 'next/image';
import { FeaturedProject } from '@/utils/types';
import Link from 'next/link';

type ProjectCardProps = {
  project: FeaturedProject;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  if (!project) {
    return <p className="text-gray-500">Project data is unavailable.</p>;
  }
  return (
    <article className="grid max-w-7xl md:grid-cols-2 gap-10 items-center not-last:overflow-hidden">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
        <div className="flex flex-1 relative h-75 md:h-100">
          <Image
            className="mx-auto block h-24 sm:mx-0 sm:shrink-0 object-cover"
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>

      <div className="space-y-4 h-full flex flex-col py-8">
        <p className="text-sm text-gray-400">
          {project.year} · {project.role}
        </p>

        <h3 className="text-2xl md:text-4xl font-medium">{project.title}</h3>

        <p className="text-gray-500 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs px-3 py-1 border rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <Link
          href="#"
          className="w-fit border-purple-200 text-(--accent) hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700"
        >
          View case study <div className="inline-block -rotate-45">→</div>
        </Link>
      </div>
    </article>
  );
};

export default ProjectCard;
