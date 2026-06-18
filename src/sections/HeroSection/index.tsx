'use client';

import { motion } from 'framer-motion';
import {
  imageFadeUpAnimation,
  headerFadeUpAnimation,
  textFadeUpAnimation,
} from '@/utils/animation';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <main className="flex flex-col w-full h-200 items-center justify-between py-28 px-16 text-center bg-linear-to-l from-gray-900 via-black to-gray-900">
      <div className="flex flex-col items-center text-center space-y-4">
        <motion.div
          {...imageFadeUpAnimation}
          className="relative w-60 h-60 rounded-full overflow-hidden"
        >
          <Image
            src="/hero_section/photo_portfolio_bw.webp"
            alt="Picture of the Buddhi in black and white"
            fill
            sizes="(max-width:768px) 100vw, (max-width:1200px) 55vw, 100vw"
            loading="eager"
            priority
            className="rounded-full object-cover"
          />
        </motion.div>
        <motion.h1
          {...headerFadeUpAnimation}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl max-w-2xl font-light tracking-wide"
        >
          Designing seamless digital experiences
        </motion.h1>
        <motion.p
          {...textFadeUpAnimation}
          className="text-foreground text-lg font-light max-w-3xl pt-4 tracking-wide"
        >
          UI/UX Designer and Frontend Developer specializing in modern,
          user-centered products
        </motion.p>
      </div>
    </main>
  );
};

export default HeroSection;
