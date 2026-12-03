'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const HIDE_AFTER_SCROLL_DOWN = 50;
const SHOW_AFTER_SCROLL_UP = 50;
const TOP_OFFSET = 10;

export const useHideOnScroll = () => {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const travelled = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    const handleScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      lastY.current = y;

      setScrolled(y > TOP_OFFSET);

      if (y <= TOP_OFFSET) {
        travelled.current = 0;
        setHidden(false);
        return;
      }

      if (delta === 0) return;

      if (Math.sign(delta) !== Math.sign(travelled.current)) {
        travelled.current = 0;
      }
      travelled.current += delta;

      if (travelled.current >= HIDE_AFTER_SCROLL_DOWN) {
        setHidden(true);
      } else if (travelled.current <= -SHOW_AFTER_SCROLL_UP) {
        setHidden(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const reveal = useCallback(() => setHidden(false), []);

  return { hidden, scrolled, reveal };
};
