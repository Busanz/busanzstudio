import { navLinks } from '@/data/navlink-data';
import { scrollToSection } from '@/utils/scroll-to-section';

const Navlinks = () => {
  return (
    <nav className="flex space-x-8">
      {navLinks.map((link, index) => {
        return (
          <button
            key={index}
            type="button"
            onClick={() => scrollToSection(link.section)}
            className={`link not-last:transition-colors duration-300 px-0 lg:px-2 py-2 font-extralight text-base lg:text-lg tracking-wide ${index === navLinks.length - 1 ? 'pr-10 lg:pr-20' : ''} hover:cursor-pointer`}
          >
            {link.name}
          </button>
        );
      })}
    </nav>
  );
};
export default Navlinks;
