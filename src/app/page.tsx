'use client';

import Navbar from '@/components/Navbar';
import AboutSection from '@/sections/AboutSection';
import ContactSection from '@/sections/ContactSection';
import FeaturedProjects from '@/sections/FeaturedProjects';
import Footer from '@/sections/Footer';
import HeroSection from '@/sections/HeroSection';

import HowIWork from '@/sections/HowIWork';
import ResumeSection from '@/sections/ResumeSection';

export default function Home() {
  return (
    <main className="flex flex-col w-full items-center justify-center">
      <Navbar />
      <HeroSection />
      <FeaturedProjects />
      <HowIWork />
      <AboutSection />
      <ResumeSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
