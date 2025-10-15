'use client';
import HeroVideo from '@/components/HeroVideo';
import InteractiveMap from '@/components/InteractiveMap';
import OrbitCarousel from '@/components/OrbitCarousel';
import ProjectsGrid from '@/components/ProjectsGrid';

export default function Page() {
  return (
    <>
      <HeroVideo />
      <OrbitCarousel />
      <ProjectsGrid />
      <InteractiveMap />
    </>
  );
}