'use client';
import Link from 'next/link';
import { navLinks } from '@/data/navlink-data';
import { socialLinks } from '@/data/about-me-section-data';
import { scrollToSection } from '@/utils/scroll-to-section';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="flex flex-col w-full bg-gray-300 px-4 py-10 md:px-8">
      <div className="mx-auto flex flex-col w-full max-w-7xl items-center gap-8">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map(({ name, section }) => (
              <li key={section}>
                <button
                  type="button"
                  onClick={() => scrollToSection(section)}
                  className="cursor-pointer font-medium text-base md:text-lg text-dark"
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-3" aria-label="Social links">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <Link
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-dark px-3 py-1 text-dark transition-colors hover:bg-accent/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Icon />
                {label}
                <span className="sr-only">(opens in a new tab)</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-20 text-center text-[0.8rem] text-gray-500">
        &copy; {year} Buddhi De Silva. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
