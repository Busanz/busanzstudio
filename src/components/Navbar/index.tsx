'use client';

import Link from 'next/link';
import Logo from '@/components/Logo';
import Navlinks from '@/components/Navlinks';
import MobileNav from '@/components/MobileNav';
import { IconLinkedIn } from '@/components/Icons';
import { useHideOnScroll } from '@/hooks/useHideOnScroll';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { hidden, scrolled, reveal } = useHideOnScroll(menuOpen);

  const isHidden = hidden && !menuOpen;

  useEffect(() => {
    const getScreenSize = () => {
      if (window.innerWidth <= 769) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };
    window.addEventListener('resize', getScreenSize);
    getScreenSize();
    return () => window.removeEventListener('resize', getScreenSize);
  }, []);

  return (
    <header
      onFocusCapture={reveal}
      className={`sticky z-50 flex w-full items-center justify-between py-2 px-0 sm:px-2 md:px-8 lg:px-10 xl:px-24 transition-[top,background-color] duration-300 ${
        isHidden ? '-top-32' : 'top-0'
      } ${scrolled ? 'bg-[#0c0b24]' : 'bg-transparent'}`}
    >
      <div className="relative z-50">
        <Logo isMobile={isMobile} />
      </div>

      <div className="flex justify-between w-fit">
        <div className="md:hidden">
          <MobileNav isOpen={menuOpen} onOpenChange={setMenuOpen} />
        </div>
        <div className="hidden md:block">
          <Navlinks />
        </div>

        <Link
          aria-label="LinkedIn Profile"
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.linkedin.com/in/buddhi-sandaruwan/"
          className="relative z-50 px-4 py-2 rounded-md"
        >
          <IconLinkedIn />
        </Link>
      </div>
    </header>
  );
};
export default Navbar;
