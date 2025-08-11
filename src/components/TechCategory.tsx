import TechBadge from '@/components/TechBadge';

type TechCategoryProps = {
  title: string;
  technologies: string[];
  icon: string;
};

export default function TechCategory({ title, technologies, icon }: TechCategoryProps) {
  return (
    <section className="tech-category mb-12 p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        <span className="text-5xl mr-4">{icon}</span>
        {title}
      </h3>
      <div className="tech-badges flex flex-wrap gap-3">
        {technologies.map((tech, index) => (
          <TechBadge key={index} name={tech} />
        ))}
      </div>
    </section>
  );
}