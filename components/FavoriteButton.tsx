
'use client';
import { useState, useEffect, type MouseEvent } from 'react';
import { Heart } from 'lucide-react';

interface FavoriteButtonProps {
  projectId: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export default function FavoriteButton({ 
  projectId, 
  size = 'md', 
  showLabel = false,
  className = '' 
}: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Check if project is in favorites
  useEffect(() => {
    const stored = localStorage.getItem('favoriteProjects');
    if (stored) {
      try {
        const favorites = JSON.parse(stored);
        setIsFavorite(favorites.includes(projectId));
      } catch (e) {
        console.error('Failed to parse favorite projects:', e);
      }
    }
  }, [projectId]);

  const toggleFavorite = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const stored = localStorage.getItem('favoriteProjects');
    let favorites: string[] = [];
    
    if (stored) {
      try {
        favorites = JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse favorite projects:', e);
      }
    }

    if (isFavorite) {
      // Remove from favorites
      favorites = favorites.filter(id => id !== projectId);
      setIsFavorite(false);
    } else {
      // Add to favorites
      favorites.push(projectId);
      setIsFavorite(true);
      
      // Trigger animation
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 600);
    }

    localStorage.setItem('favoriteProjects', JSON.stringify(favorites));
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('favoritesUpdated'));
  };

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  return (
    <button
      onClick={toggleFavorite}
      className={`
        ${sizeClasses[size]}
        ${isFavorite ? 'bg-red-500 hover:bg-red-600' : 'bg-white/10 hover:bg-white/20'}
        rounded-full flex items-center justify-center transition-all duration-200
        ${isAnimating ? 'scale-125' : 'scale-100'}
        ${className}
      `}
      title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart
        size={iconSizes[size]}
        className={`transition-all duration-200 ${
          isFavorite ? 'fill-white' : 'fill-none'
        }`}
      />
      {showLabel && (
        <span className="ml-2 text-sm font-medium">
          {isFavorite ? 'Saved' : 'Save'}
        </span>
      )}
    </button>
  );
}
