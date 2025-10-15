'use client';
import { PROJECTS } from '../data/projects';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// Leaflet client only
const MapClient = dynamic(() => import('./MapClient'), { ssr: false });

type Project = {
  id: string;
  title: string;
  developer: string;
  location?: string;
  price?: string;
  image?: string;
  coords?: [number, number];
};


export default function InteractiveMap() {
  const [projects, setProjects] = useState<Project[]>([]);
  
  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch('/api/dubai/projects');
        const data = await res.json();
        setProjects(data.projects || []);
      } catch (error) {
        console.error("Failed to fetch projects for map:", error);
      }
    }
    fetchProjects();
  }, []);
  
  const markers = projects.map((p) => ({
    id: p.id,
    title: p.title || 'Untitled Project',
    developer: p.developer,
    coords:
      Array.isArray(p.coords) && p.coords.length === 2
        ? (p.coords as [number, number])
        : [25.2048, 55.2708], // دبي كافتراضي
    price: p.price,
    location: p.location,
    image: p.image,
  
  }));

  return (
    <div className="relative w-full h-[70vh] overflow-hidden">
      <MapClient markers={markers} />

      {/* Glass Info Panel */}
      <div className="absolute top-1/2 right-8 transform -translate-y-1/2 w-[420px] glass-liquid bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-6 animate-fadeIn z-20">
        <h2 className="text-3xl font-semibold text-white mb-3">Explore Dubai Projects</h2>
        <p className="text-gray-200 mb-6 text-sm leading-relaxed">
          Discover luxury developments across Dubai&apos;s most prestigious areas.
        </p>
        <a
          href="#projects"
          className="inline-block px-6 py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-semibold rounded-full hover:scale-105 shadow-lg transition-all duration-300"
        >
          View All Properties
        </a>

        <div className="mt-6 space-y-4 overflow-y-auto max-h-[32vh] pr-2">
          {projects.slice(0, 6).map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-4 bg-black/50 hover:bg-black/70 rounded-2xl p-3 backdrop-blur-md border border-white/10 transition-all duration-300"
            >
              <img
                src={p.image || '/images/default-project.svg'}
                alt={p.title || 'Project'}
                className="w-20 h-16 rounded-xl object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/images/default-project.svg';
                }}
              />
              <div>
                <h3 className="text-white text-sm font-medium">{p.title}</h3>
                <p className="text-gray-400 text-xs">{p.location}</p>
                <p className="text-amber-400 text-xs font-semibold">
                  {p.price || 'Price on request'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}