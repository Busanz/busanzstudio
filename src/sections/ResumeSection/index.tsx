'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import {
  education,
  experience,
  researchAndProjects,
  techSkills,
} from '@/data/resume-section-data';

const fadeInView = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7 },
};

const SubHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-xl md:text-2xl font-light mb-8 text-heading">
    {children}
  </h3>
);

const ResumeSection = () => {
  return (
    <section
      data-section="resume"
      className="flex flex-col items-center px-2 md:px-6 py-12 w-full mx-auto bg-gray-900"
    >
      <div className="w-full max-w-7xl space-y-20">
        <SectionHeader
          title="Resume"
          description="My education, experience, research, and the tools I use."
        />

        <motion.div {...fadeInView}>
          <SubHeading>Experience</SubHeading>
          <ol className="relative ml-2 max-w-4xl space-y-10 border-l border-accent/40">
            {experience.map((job) => (
              <li key={job.id} className="relative pl-6">
                <span
                  aria-hidden="true"
                  className="absolute -left-1.25 top-2.5 size-2.5 rounded-full bg-accent"
                />
                <p className="text-sm text-gray-500">{job.period}</p>
                <h4 className="text-lg text-accent tracking-wide">
                  {job.role}
                </h4>
                {(job.company || job.location) && (
                  <p className="text-foreground font-light">
                    {[job.company, job.location].filter(Boolean).join(', ')}
                  </p>
                )}
                {job.points && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-300 leading-relaxed">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {job.summary && (
                  <p className="mt-3 text-gray-300 leading-relaxed">
                    {job.summary}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </motion.div>

        <motion.div {...fadeInView}>
          <SubHeading>Tech skills</SubHeading>
          <div className="grid md:grid-cols-2 gap-10">
            {techSkills.map((group) => (
              <div
                key={group.category}
                className="p-4 border-[0.5px] rounded-xl"
              >
                <h4 className="text-lg text-accent tracking-wide mb-8">
                  {group.category}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map(({ name, icon: Icon, iconColor }) => (
                    <li
                      key={name}
                      className="inline-flex items-center gap-2 pr-5 py-2 text-foreground font-light text-lg"
                    >
                      {Icon && (
                        <Icon
                          className="size-6"
                          color={iconColor ?? 'default'}
                        />
                      )}
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeInView}>
          <SubHeading>Research and projects</SubHeading>
          <div className="grid md:grid-cols-2 gap-6">
            {researchAndProjects.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-3 border-[0.5px] p-4 rounded-xl"
              >
                <div>
                  <h4 className="text-lg text-accent tracking-wide">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-500">{item.context}</p>
                </div>
                <p className="text-gray-500 leading-relaxed">
                  {item.description}
                </p>
                {item.tags && (
                  <ul
                    className="flex flex-wrap gap-2"
                    aria-label="Tools and technologies"
                  >
                    {item.tags.map((tag) => (
                      <li key={tag} className="text-sm px-1 py-1 rounded-full">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
                {item.link && (
                  <Link
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto w-fit text-sm text-gray-400"
                  >
                    {item.link.label}
                    <span aria-hidden="true"> ↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </Link>
                )}
              </article>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeInView}>
          <SubHeading>Education</SubHeading>
          <ul className="grid gap-4 md:grid-cols-3">
            {education.map((item) => (
              <li key={item.id} className="flex gap-4">
                {item.logo && (
                  <div className="relative h-12 md:h-20 w-12 md:w-20 shrink-0 overflow-hidden rounded-md bg-white p-1">
                    <Image
                      src={item.logo}
                      alt={`${item.school} logo`}
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                    />
                  </div>
                )}
                <div className="space-y-1">
                  <p className="text-lg text-accent tracking-wide">
                    {item.degree}
                  </p>
                  <p className="text-foreground font-light">{item.school}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

ResumeSection.displayName = 'ResumeSection';

export default ResumeSection;
