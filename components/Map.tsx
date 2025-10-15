'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const MapClient = dynamic(() => import('./MapClient'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gray-200 flex items-center justify-center">Loading map...</div>
});

type Project = {
  id: string;
  title: string;
  developer: string;
  location?: string;
  price?: string;
  image?: string;
  coords?: [number, number];
};

export default function Map() {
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

  const markers = projects.map(project => ({
    id: project.id,
    title: project.title || 'Untitled Project',
    developer: project.developer || 'Unknown Developer',
    coords: Array.isArray(project.coords) ? project.coords : [25.2048, 55.2708], // Dubai coordinates as fallback
    price: project.price || 'N/A',
    image: project.image || '/placeholder.jpg',
    location: project.location,
  }));

  return <MapClient markers={markers} />;
}