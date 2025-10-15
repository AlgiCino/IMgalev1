
'use client';
import { useState, useEffect } from 'react';
import { X, Plus, ArrowLeft } from 'lucide-react';
import ComparisonCard from './ComparisonCard';
import { useRouter } from 'next/navigation';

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

interface ComparisonToolProps {
  initialProjects?: Project[];
}

export default function ComparisonTool({ initialProjects = [] }: ComparisonToolProps) {
  const [comparedProjects, setComparedProjects] = useState<Project[]>(initialProjects);
  const [loading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [availableProjects, setAvailableProjects] = useState<Project[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const router = useRouter();

  // Load comparison from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('comparisonProjects');
    if (stored && initialProjects.length === 0) {
      try {
        const parsed = JSON.parse(stored);
        setComparedProjects(parsed);
      } catch (e) {
        console.error('Failed to parse stored comparison:', e);
      }
    }
  }, [initialProjects.length]);

  // Save to localStorage whenever comparison changes
  useEffect(() => {
    if (comparedProjects.length > 0) {
      localStorage.setItem('comparisonProjects', JSON.stringify(comparedProjects));
    } else {
      localStorage.removeItem('comparisonProjects');
    }
  }, [comparedProjects]);

  // Fetch available projects for adding
  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch('/api/dubai/projects');
        if (res.ok) {
          const data = await res.json();
          setAvailableProjects(data.projects || []);
        }
      } catch (e) {
        console.error('Failed to fetch projects:', e);
      }
    }
    if (showAddModal) {
      fetchProjects();
    }
  }, [showAddModal]);

  const removeProject = (id: string) => {
    setComparedProjects(prev => prev.filter(p => p.id !== id));
  };

  const addProject = (project: Project) => {
    if (comparedProjects.length >= 4) {
      setError('Maximum 4 properties can be compared');
      return;
    }
    if (comparedProjects.find(p => p.id === project.id)) {
      setError('This property is already in comparison');
      return;
    }
    setComparedProjects(prev => [...prev, project]);
    setShowAddModal(false);
    setError(null);
  };

  const clearAll = () => {
    setComparedProjects([]);
    localStorage.removeItem('comparisonProjects');
  };

  const filteredAvailableProjects = availableProjects.filter(
    p => !comparedProjects.find(cp => cp.id === p.id)
  );

  return (
    <div className="min-h-screen bg-black text-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <button
            onClick={() => router.back()}
            className="flex items-center space-x-2 text-white/70 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold mb-2">Property Comparison</h1>
              <p className="text-white/70">
                Compare up to 4 properties side by side
              </p>
            </div>
            
            <div className="flex gap-3">
              {comparedProjects.length > 0 && (
                <button
                  onClick={clearAll}
                  className="btn-ghost text-sm"
                >
                  Clear All
                </button>
              )}
              {comparedProjects.length < 4 && (
                <button
                  onClick={() => setShowAddModal(true)}
                  className="btn-gold text-sm flex items-center space-x-2"
                >
                  <Plus size={18} />
                  <span>Add Property</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 glass-strong border-red-500/50 rounded-xl p-4 flex items-center justify-between">
            <p className="text-red-400">{error}</p>
            <button onClick={() => setError(null)} className="text-white/60 hover:text-white">
              <X size={18} />
            </button>
          </div>
        )}

        {/* Comparison Grid */}
        {comparedProjects.length === 0 ? (
          <div className="glass-strong rounded-2xl p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <Plus size={32} className="text-white/40" />
              </div>
              <h3 className="text-2xl font-bold mb-3">No Properties to Compare</h3>
              <p className="text-white/60 mb-6">
                Start adding properties to compare their features, prices, and amenities side by side.
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-gold"
              >
                Add Your First Property
              </button>
            </div>
          </div>
        ) : (
          <div className={`grid gap-6 ${
            comparedProjects.length === 1 ? 'grid-cols-1 max-w-md mx-auto' :
            comparedProjects.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
            comparedProjects.length === 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
            'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
          }`}>
            {comparedProjects.map((project: Project) => (
              <ComparisonCard
                key={project.id}
                project={project}
                onRemove={removeProject}
              />
            ))}
          </div>
        )}

        {/* Add Property Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="glass-strong rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden flex flex-col">
              {/* Modal Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Add Property to Compare</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto flex-1">
                {loading ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-gold mx-auto mb-4"></div>
                    <p className="text-white/60">Loading properties...</p>
                  </div>
                ) : filteredAvailableProjects.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-white/60">No more properties available to add</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredAvailableProjects.map(project => (
                      <div
                        key={project.id}
                        className="glass rounded-xl overflow-hidden cursor-pointer hover:bg-white/10 transition-colors"
                        onClick={() => addProject(project)}
                      >
                        <div className="relative h-40">
                          <img
                            src={project.image || '/images/default-project.svg'}
                            alt={project.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = '/images/default-project.svg';
                            }}
                          />
                          <div className="absolute top-2 left-2 chip text-xs">{project.developer}</div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-sm mb-1 line-clamp-2">{project.title}</h3>
                          <p className="text-white/70 text-xs mb-2">{project.location}</p>
                          <p className="text-brand-gold text-sm font-medium">{project.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
