'use client';

import Link from 'next/link';
import Logo from '@/components/Logo';
import Navlinks from '@/components/Navlinks';
import { IconLinkedIn } from '@/utils/svg';
import { MobileMenuIcon } from '@/utils/svg';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const getScreenSize = () => {
      if (window.innerWidth <= 950) {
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
    <header className="relative flex w-full py-2 px-0 sm:px-2 md:px-8 lg:px-10 xl:px-24 items-center justify-between">
      <Logo isMobile={isMobile} />

      <div className="flex justify-between w-fit">
        {isMobile ? (
          <div className="px-3 pt-2 cursor-pointer">
            <MobileMenuIcon />
          </div>
        ) : (
          <Navlinks />
        )}

        <Link
          aria-label="LinkedIn Profile"
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.linkedin.com/in/buddhi-sandaruwan/"
          className="px-4 py-2 rounded-md"
        >
          <IconLinkedIn />
        </Link>
      </div>
    </header>
  );
};
export default Navbar;
