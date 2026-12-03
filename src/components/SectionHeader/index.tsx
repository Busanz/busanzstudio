import { headerFadeUpInView, paragraphFadeUpInView } from '@/utils/animation';
import { motion } from 'framer-motion';

type Props = {
  title: string;
  description: string;
};

const SectionHeader = ({ title = '', description = '' }: Props) => {
  return (
    <div className={`flex flex-col w-full items-start max-w-2xl mb-4 }`}>
      <motion.h1
        {...headerFadeUpInView}
        className={`text-[1.5rem] md:text-[2rem] lg:text-[2.3rem] font-light tracking-wide mb-6 text-heading`}
      >
        {title}
      </motion.h1>
      {description && (
        <motion.p
          {...paragraphFadeUpInView}
          className="text-foreground text-[1rem] md:text-lg font-light mb-12"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeader;
