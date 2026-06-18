import { Racing_Sans_One } from 'next/font/google';

const racingSansOne = Racing_Sans_One({
  subsets: ['latin'],
  weight: '400',
});

type Props = {
  title: string;
  description: string;
};

const SectionHeader = ({ title = '', description = '' }: Props) => {
  return (
    <div className={`flex flex-col w-full items-start max-w-2xl mb-4 }`}>
      <h1
        className={`text-[2.4rem] font-light tracking-wide mb-10 text-accent ${racingSansOne.className}`}
      >
        {title}
      </h1>
      {description && (
        <p className="text-foreground text-lg font-light mb-12">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
