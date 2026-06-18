import { howIWorkData } from '@/data/data';
import SectionHeader from '@/components/SectionHeader';

export default function HowIWork() {
  return (
    <section
      aria-labelledby="how-i-work-title"
      className="flex flex-col w-full items-center py-16 px-5 md:px-52 grid-background bg-gray-900"
    >
      <div className="flex flex-col space-x-12 py-8">
        <SectionHeader title={howIWorkData.title} description={''} />
        <div className="flex w-full my-8 gap-7">
          {howIWorkData.items.map((item, index) => (
            <div key={index} className="flex flex-col items-start">
              <h3 className="text-(--accent) text-2xl pb-4 tracking-wide font-light">
                {item.title}
              </h3>
              <p className="text-lg tracking-wide font-extralight">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
