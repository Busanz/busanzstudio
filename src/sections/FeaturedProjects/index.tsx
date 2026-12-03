import { featuredProjects } from '@/data/featured-section-data';
import SectionHeader from '@/components/SectionHeader';
import { FeaturedProject } from '@/utils/types';
import ProjectCard from '@/components/ProjectCard';

const FeaturedProjects = () => {
  return (
    <section
      data-section="featuredProjects"
      className="flex flex-col items-center px-2 md:px-6 pt-8 pb-4 md:py-12 w-full mx-auto"
    >
      <div>
        <SectionHeader
          title="Featured projects"
          description="A selection of my most impactful work, showcasing my ability to solve complex problems and deliver exceptional results."
        />
        {featuredProjects.map((projectItem: FeaturedProject) => (
          <ProjectCard key={projectItem.id} project={projectItem} />
        ))}
      </div>
    </section>
  );
};

FeaturedProjects.displayName = 'FeaturedProjects';

export default FeaturedProjects;
