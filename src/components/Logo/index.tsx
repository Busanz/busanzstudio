import { Yaldevi } from 'next/font/google';

type LogoProps = {
  isMobile: boolean;
};

const yaldevi = Yaldevi({
  subsets: ['latin'],
  weight: '400',
});

const Logo = ({ isMobile }: LogoProps) => {
  const handleClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };
  return (
    <button
      onClick={handleClick}
      className={`flex w-fit justify-center items-center ${yaldevi.className} text-2xl px-4 py-1 font-thin cursor-pointer`}
    >
      bu<span className="text-accent font-thin">sanz</span>
      {!isMobile && (
        <>
          <span className="text-3xl">.</span>
          <span className="text-xl">බුසන්ස්</span>
        </>
      )}
    </button>
  );
};
export default Logo;
