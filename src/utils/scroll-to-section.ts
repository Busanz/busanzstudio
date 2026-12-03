export const scrollToSection = (section: string) => {
  const element = document.querySelector<HTMLElement>(
    `[data-section="${section}"]`,
  );

  if (!element) return;

  element.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
};
