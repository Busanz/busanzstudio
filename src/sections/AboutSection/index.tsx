'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import { aboutParagraphs, socialLinks } from '@/data/about-me-section-data';
import { paragraphFadeUpInView } from '@/utils/animation';
const AboutSection = () => {
  return (
    <section
      data-section="about"
      className="flex flex-col items-center px-2 md:px-6 py-12 w-full mx-auto bg-gray-800"
    >
      <div className="w-full max-w-190">
        <SectionHeader
          title="About me"
          description="A web developer with an HCI background who learns fast and solves problems."
        />

        <motion.div
          {...paragraphFadeUpInView}
          className="flex max-w-7xl space-y-5 gap-5 "
        >
          <div className="max-w-3xl space-y-5 -mt-10">
            {aboutParagraphs.map((text) => (
              <p
                key={text}
                className="text-foreground text-base md:text-lg font-light leading-relaxed tracking-[0.015em] [word-spacing:0.08em] max-w-prose"
              >
                {text}
              </p>
            ))}
            <ul className="flex flex-wrap gap-3 pt-4" aria-label="Social links">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-accent px-3 py-1 text-accent transition-colors hover:bg-accent/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Icon />
                    {label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

AboutSection.displayName = 'AboutSection';

export default AboutSection;
