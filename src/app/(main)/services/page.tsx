import { servicesData } from '@/lib/constants';
import TechCategory from '@/components/TechCategory';

export default function ServicesPage() {
  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-4 text-gray-800">Nuestros Servicios</h1>
      <p className="text-xl text-center text-gray-600 mb-12">
        Tecnologías modernas para soluciones innovadoras
      </p>
      
      <div className="space-y-12">
        {servicesData.map((category) => (
          <TechCategory 
            key={category.id}
            title={category.name}
            technologies={category.items}
            icon={category.icon}
          />
        ))}
      </div>
    </div>
  );
}