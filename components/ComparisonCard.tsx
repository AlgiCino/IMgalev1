
'use client';
import Image from 'next/image';
import { X } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  developer: string;
  location: string;
  price: string;
  image: string;
  description?: string;
  features?: string[];
  tags?: string[];
  type?: string;
  rooms?: string[];
  status?: string;
}

interface ComparisonCardProps {
  project: Project;
  onRemove: (id: string) => void;
  showRemove?: boolean;
}

export default function ComparisonCard({ project, onRemove, showRemove = true }: ComparisonCardProps) {
  return (
    <div className="glass-strong rounded-2xl overflow-hidden relative group">
      {/* Remove Button */}
      {showRemove && (
        <button
          onClick={() => onRemove(project.id)}
          className="absolute top-3 right-3 z-10 bg-red-500/90 hover:bg-red-600 text-white rounded-full p-2 transition-all duration-200 opacity-0 group-hover:opacity-100"
          aria-label="Remove from comparison"
        >
          <X size={16} />
        </button>
      )}

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={project.image || '/images/default-project.svg'}
          alt={project.title}
          fill
          className="object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = '/images/default-project.svg';
          }}
        />
        <div className="absolute top-3 left-3 chip">{project.developer}</div>
        {project.status && (
          <div className="absolute bottom-3 right-3 text-xs px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm">
            {project.status}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Title & Location */}
        <div>
          <h3 className="font-bold text-lg leading-tight mb-1">{project.title}</h3>
          <p className="text-white/70 text-sm">{project.location}</p>
        </div>

        {/* Price */}
        <div className="border-t border-white/10 pt-4">
          <span className="text-white/60 text-xs uppercase tracking-wide">Price</span>
          <p className="text-brand-gold font-semibold text-lg mt-1">{project.price}</p>
        </div>

        {/* Type */}
        {project.type && (
          <div className="border-t border-white/10 pt-4">
            <span className="text-white/60 text-xs uppercase tracking-wide">Property Type</span>
            <p className="font-medium mt-1">{project.type}</p>
          </div>
        )}

        {/* Rooms */}
        {project.rooms && project.rooms.length > 0 && (
          <div className="border-t border-white/10 pt-4">
            <span className="text-white/60 text-xs uppercase tracking-wide">Available Units</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.rooms.map((room, index) => (
                <span
                  key={index}
                  className="text-xs bg-white/10 px-3 py-1 rounded-full"
                >
                  {room}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="border-t border-white/10 pt-4">
            <span className="text-white/60 text-xs uppercase tracking-wide">Highlights</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="text-xs border border-brand-gold/30 text-brand-gold px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        {project.features && project.features.length > 0 && (
          <div className="border-t border-white/10 pt-4">
            <span className="text-white/60 text-xs uppercase tracking-wide">Key Features</span>
            <ul className="mt-2 space-y-2">
              {project.features.slice(0, 4).map((feature, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm">
                  <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mt-1.5 flex-shrink-0" />
                  <span className="text-white/80">{feature}</span>
                </li>
              ))}
              {project.features.length > 4 && (
                <li className="text-xs text-white/50 italic">
                  +{project.features.length - 4} more features
                </li>
              )}
            </ul>
          </div>
        )}

        {/* View Details Button */}
        <div className="border-t border-white/10 pt-4">
          <a
            href={`/projects/${project.id}`}
            className="btn-gold w-full text-center block text-sm"
          >
            View Full Details
          </a>
        </div>
      </div>
    </div>
  );
}
