
'use client';
import { useEffect, useState } from 'react';
import Filters from './Filters';
import type { FiltersState } from './Filters';
import ProjectCard from './ProjectCard';
import Spinner from './Spinner';

export interface Project {
  id: string;
  title: string;
  developer: string;
  location?: string;
  price?: string;
  image?: string;
  images?: string[];
  gallery?: string[];
  link?: string;
  description?: string;
  tags?: string[];
  type?: string;
  status?: string;
  rooms?: string[] | string;
  slug?: string;
  coords?: [number, number];
}


export default function ProjectsGrid() {
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [filters, setFilters] = useState<FiltersState>({
    developer: 'All',
    type: 'All',
    rooms: 'All',
    status: 'All',
  });

  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        const res = await fetch('/api/dubai/projects');
        if (!res.ok) throw new Error('Failed to fetch projects');
        const data = await res.json();
        setAllProjects(data.projects || []);
        setFilteredProjects(data.projects || []); // Initially show all
      } catch (err: any) {
        setError(err.message);
        console.error("Failed to fetch projects:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  useEffect(() => {
    function applyFilters(list: Project[]) {
        return list.filter((p: Project) => {
            const dev = String(p.developer || '').toLowerCase();
            const type = String(p.type || '').toLowerCase();
            const status = String(p.status || '').toLowerCase();

            // Developer
            if (filters.developer !== 'All' && dev !== filters.developer.toLowerCase()) return false;

            // Type
            if (filters.type !== 'All' && type !== filters.type.toLowerCase()) return false;

            // Status
            if (filters.status !== 'All' && !status.includes(filters.status.toLowerCase())) return false;
            
            // Rooms
            if (filters.rooms !== 'All') {
                const desired = filters.rooms.replace('BR', '').replace('+', '');
                const roomsAsArray = Array.isArray(p.rooms) ? p.rooms : p.rooms ? [p.rooms] : [];
                if (filters.rooms === '4BR+') {
                    const roomNum = roomsAsArray.some((r: string) => parseInt(r) >= 4);
                    if (!roomNum) return false;
                } else {
                    const hasRoom = roomsAsArray.some((r: string) => r.includes(desired));
                    if (!hasRoom && !p.title.includes(desired)) return false;
                }
            }

            return true;
        });
    }
    setFilteredProjects(applyFilters(allProjects));
  }, [filters, allProjects]);

  return (
    <section id="projects" className="py-20 bg-black/50 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Explore Dubai Projects</h2>
        <div className="mb-8">
          <Filters state={filters} setState={setFilters} />
        </div>
        {loading && <div className="flex justify-center py-10"><Spinner /></div>}
        {error && <p className="text-center text-red-400 py-10">{error}</p>}
        {!loading && !error && (
            filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {filteredProjects.map((p: Project) => (
                        <ProjectCard key={p.id} p={p} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10 text-white/70">
                    No projects match the current filters.
                </div>
            )
        )}
      </div>
    </section>
  );
}
