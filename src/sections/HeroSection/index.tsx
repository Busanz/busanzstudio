'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  imageFadeUpAnimation,
  headerFadeUpAnimation,
  textFadeUpAnimation,
  buttonFadeUpAnimation,
} from '@/utils/animation';
import { scrollToSection } from '@/utils/scroll-to-section';
import heroImage from '@/assets/img/hero-section/photo_portfolio_bw.webp';

const HeroSection = () => {
  return (
    <section className="flex w-full h-fit min-h-screen-minus-header-lg lg:h-screen-minus-header-lg items-center justify-between px-0 sm:px-2 md:px-8 lg:px-10 xl:px-24 bg-linear-to-t md:bg-linear-to-l from-[#0c0b24] via-[#4D494466] to-[#202022]">
      <div className="mx-auto flex w-full max-w-7xl flex-col lg:flex-row items-center">
        <motion.div
          {...imageFadeUpAnimation}
          className="w-full lg:w-[42%] flex justify-center mt-1 lg:mt-0"
        >
          <Image
            src={heroImage}
            alt="Portrait of Buddhi"
            width={1800}
            height={2016}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 540px"
            quality={75}
            loading="eager"
            fetchPriority="high"
            className="w-full h-auto max-w-md lg:max-w-none"
          />
        </motion.div>

        <div className="w-full lg:w-[58%] flex flex-col justify-start lg:justify-center items-center lg:items-start px-6 lg:px-12 my-10 lg:mt-0">
          <motion.h1
            {...headerFadeUpAnimation}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-4xl font-light text-center lg:text-left"
          >
            Solving real problems, building working products
          </motion.h1>

          <motion.p
            {...textFadeUpAnimation}
            className="text-foreground text-base md:text-lg/relaxed lg:text-xl/relaxed font-extralight max-w-xl pt-6 tracking-wide text-center lg:text-left"
          >
            Fullstack web developer and UI/UX Designer building fast, accessible
            applications with React, Vue, Next.js, TypeScript, Node.js, and
            PostgreSQL, plus AI-powered agentic workflows.
          </motion.p>
          <motion.button
            {...buttonFadeUpAnimation}
            type="button"
            className="px-7 py-2 border-accent border rounded-full mt-8 lg:mt-15 text-lg/relaxed lg:text-xl/relaxed text-accent cursor-pointer hover:bg-accent/15"
            onClick={() => scrollToSection('featuredProjects')}
          >
            Featured projects
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
