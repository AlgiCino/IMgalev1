
import DeveloperCard from '@/components/DeveloperCard';
import { developers } from '@/data/developers';

type Developer = {
  id: string;
  name: string;
  slug: string;
  logo: string;
  projects: number;
  description: string;
};

export default function DevelopersPage() {
  return (
    <div className="min-h-screen bg-black text-white pt-24">
      <section className="container mx-auto py-16 md:py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-gold mb-12">
          Featured Developers
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {developers.map((dev: Developer) => (
            <DeveloperCard key={dev.slug} developer={dev} />
          ))}
        </div>
      </section>
    </div>
  );
}
