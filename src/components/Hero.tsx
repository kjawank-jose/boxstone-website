import Logo from '@/components/logo';

type HeroProps = {
  title: string;
  subtitle: string;
};

export default function Hero({ title, subtitle }: HeroProps) {
  return (
    <div className="hero-section bg-gradient-to-r from-blue-50 to-indigo-100 py-20 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center mb-6">
          <Logo />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{title}</h1>
        <p className="text-xl text-gray-600 mb-8">{subtitle}</p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300 ease-in-out transform hover:scale-105">
          Descubre más
        </button>
      </div>
    </div>
  );
}