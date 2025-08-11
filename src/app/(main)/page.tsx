import Hero from '@/components/Hero';
import { Mission, Vision, Objective, History } from '@/components/About';

export default function Home() {
  return (
    <>
      <Hero 
        title="Transformando ideas en código" 
        subtitle="Desarrollo de software a medida con tecnologías modernas"
      />
      <Mission />
      <Vision />
      <Objective />
      <History />
    </>
  );
}