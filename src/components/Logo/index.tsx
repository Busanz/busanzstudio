import { Yaldevi } from 'next/font/google';
import Link from 'next/link';

const yaldevi = Yaldevi({
  subsets: ['latin'],
  weight: '400',
});

const Logo = () => {
  return (
    <Link
      href="/"
      className={`${yaldevi.className} text-2xl px-4 py-1 font-thin cursor-pointer`}
    >
      bu<span className="text-accent font-thin">sanz</span>
      <span className="text-3xl">.</span>
      <span className="text-xl">බුසන්ස්</span>
    </Link>
  );
};
export default Logo;
