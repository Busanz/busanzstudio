'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks } from '@/data/navlink-data';
import { scrollToSection } from '@/utils/scroll-to-section';
import { CloseIcon, MobileMenuIcon } from '@/components/Icons';

type MobileNavProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

const MobileNav = ({ isOpen, onOpenChange }: MobileNavProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pendingSection = useRef<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    if (!isOpen) return;

    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = 'hidden';

    return () => {
      html.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen || !pendingSection.current) return;
    scrollToSection(pendingSection.current);
    pendingSection.current = null;
  }, [isOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) onOpenChange(false);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [onOpenChange]);

  const handleSelect = (section: string) => {
    pendingSection.current = section;
    onOpenChange(false);
  };

  return (
    <div className="flex">
      <button
        ref={buttonRef}
        type="button"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => onOpenChange(!isOpen)}
        className="relative z-50 cursor-pointer px-3 pt-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {isOpen ? <CloseIcon /> : <MobileMenuIcon />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-[#0c0b24]/95 px-6 pb-10 pt-14 backdrop-blur-sm"
          >
            <ul className="flex flex-col pl-4">
              {navLinks.map((link) => (
                <li
                  key={link.section}
                  className="first:mt-20 border-b-[0.5px] border-foreground/10 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => handleSelect(link.section)}
                    className="w-full cursor-pointer py-4 text-left text-lg font-extralight tracking-wide transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNav;
