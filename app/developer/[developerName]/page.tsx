
'use client';
import { useEffect, useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import Spinner from '@/components/Spinner';

type Project = {
  id: string;
  developer: string;
  title: string;
  location?: string;
  price?: string;
  image?: string;
  link?: string;
  slug?: string;
  gallery?: string[];
  tags?: string[];
};

export default function DeveloperProjectsPage({ params }: { params: { developerName: string } }) {
  const { developerName } = params;
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      setLoading(true);
      try {
        const res = await fetch('/api/dubai/projects');
        if (!res.ok) throw new Error('Failed to fetch projects');
        const data = await res.json();
        const allProjects: Project[] = data.projects || [];
        
        const decodedDeveloperName = decodeURIComponent(developerName).toLowerCase();

        const filteredProjects = allProjects.filter(
          project => (project.developer?.toLowerCase() || '').replace(/\s+/g, '-') === decodedDeveloperName
        );

        setProjects(filteredProjects);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    if (developerName) {
      fetchProjects();
    }
  }, [developerName]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24">
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 capitalize text-brand-gold">
                {typeof developerName === 'string' ? developerName.replace(/-/g, ' ') : 'Developer'} Projects
            </h1>
            {projects.length === 0 ? (
                <div className="text-center py-12">
                <p className="text-white/70 text-lg">No projects found for this developer.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project: Project) => (
                    <ProjectCard key={project.id} p={{
                        id: project.id,
                        developer: project.developer,
                        title: project.title,
                        location: project.location || 'Location not specified',
                        price: project.price || 'Price on request',
                        image: project.image || '/images/default-project.svg',
                        link: `/projects/${project.slug || project.id}`,
                        slug: project.slug,
                        gallery: project.gallery,
                        tags: project.tags
                    }} />
                ))}
                </div>
            )}
        </div>
    </div>
  );
};
