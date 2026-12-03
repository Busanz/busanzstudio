import { Yaldevi } from 'next/font/google';
import Link from 'next/link';

type LogoProps = {
  isMobile: boolean;
};

const yaldevi = Yaldevi({
  subsets: ['latin'],
  weight: '400',
});

const Logo = ({ isMobile }: LogoProps) => {
  return (
    <Link
      href="/"
      className={`flex w-fit justify-center items-center ${yaldevi.className} text-2xl px-4 py-1 font-thin cursor-pointer`}
    >
      bu<span className="text-accent font-thin">sanz</span>
      {!isMobile && (
        <>
          <span className="text-3xl">.</span>
          <span className="text-xl">බුසන්ස්</span>
        </>
      )}
    </Link>
  );
};
export default Logo;
