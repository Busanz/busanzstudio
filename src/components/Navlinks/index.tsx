import { navLinks } from '@/data/data';
import Link from 'next/link';

const Navlinks = () => {
  return (
    <nav className="flex space-x-8">
      {navLinks.map((link, index) => (
        <Link
          key={index}
          href={link.href}
          className={`link not-last:transition-colors duration-300 px-2 py-2 ${index === navLinks.length - 1 ? 'pr-10 lg:pr-20' : ''}`}
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
};
export default Navlinks;
