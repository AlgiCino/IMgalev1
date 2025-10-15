
import Link from 'next/link';

type Developer = {
  id: string;
  name: string;
  slug: string;
  logo: string;
  projects: number;
  description: string;
};

interface DeveloperCardProps {
  developer: Developer;
}

export default function DeveloperCard({ developer }: DeveloperCardProps) {
  return (
    <Link 
      href={`/developer/${developer.slug}`}
      className="group glass rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(212,175,55,0.3)] border border-transparent hover:border-[#D4AF37]"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={developer.logo || '/images/default-developer.svg'}
          alt={developer.name}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = '/images/default-developer.svg';
          }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold tracking-tight">{developer.name}</h3>
        <p className="text-white/70 text-sm mt-2 line-clamp-2">
          {developer.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-yellow-400 font-medium">
            {developer.projects} {developer.projects === 1 ? 'Project' : 'Projects'}
          </span>
          <span className="text-white/60 text-sm">View Projects →</span>
        </div>
      </div>
    </Link>
  );
};
