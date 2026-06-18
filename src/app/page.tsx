import Navbar from '@/components/Navbar';
import FeaturedProjects from '@/sections/FeaturedProjects';
import HeroSection from '@/sections/HeroSection';
// import HowIWork from '@/sections/HowIWork';

export default function Home() {
  return (
    <div className="flex flex-col w-full items-center justify-center">
      <Navbar />
      <HeroSection />
      <FeaturedProjects />
      {/* <HowIWork /> */}
    </div>
  );
}
