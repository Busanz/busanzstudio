import { howIWorkData } from '@/data/how-i-work-section-data';
import SectionHeader from '@/components/SectionHeader';

export default function HowIWork() {
  return (
    <section
      aria-labelledby="how-i-work-title"
      className="flex flex-col w-full items-center py-16 px-5 grid-background bg-gray-900"
    >
      <div className="flex flex-col space-x-12 py-8">
        <SectionHeader
          title="We'll from ambiguity to impact. I design and build products that move businesses forward"
          description={''}
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:max-w-7xl">
          {howIWorkData.map((item, index) => (
            <div key={index} className="flex flex-col items-start">
              <h2 className="text-accent pb-4 tracking-wide font-light max-w-lg text-xl md:text-2xl">
                {item.title}
              </h2>
              <p className="text-md md:text-lg tracking-wide font-extralight max-w-lg">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
