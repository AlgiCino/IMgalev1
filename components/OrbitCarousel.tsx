
'use client';
import { useEffect, useRef, useState } from 'react';

type Project = {
  id: string;
  title: string;
  developer: string;
  image: string;
  location: string;
  price: string;
  gallery?: string[];
};

type Card = {
  id: string;
  title: string;
  developer: string;
  hero: string;
  location: string;
  priceLabel: string;
};

export default function OrbitCarousel() {
  const [items, setItems] = useState<Card[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const radius = 340; // نصف قطر الدائرة
  const speed = 0.0028; // سرعة الدوران

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch('/api/dubai/projects');
        const data = await res.json();
        const projects: Project[] = data.projects || [];
        const carouselItems: Card[] = projects.slice(0, 5).map(p => ({
          id: p.id || p.title || '',
          title: p.title || '',
          developer: p.developer || '',
          hero: p.image || (p.gallery && p.gallery[0]) || '',
          location: p.location || '',
          priceLabel: p.price || 'Contact for price',
        }));
        setItems(carouselItems);
      } catch (error) {
        console.error("Failed to fetch projects for carousel:", error);
      }
    }
    fetchProjects();
  }, []);

  useEffect(() => {
    let raf = 0;
    let angle = 0;

    const loop = () => {
      if (!paused && ref.current) {
        angle += speed;
        const cards = Array.from(
          ref.current.querySelectorAll<HTMLElement>('[data-orbit-card]')
        );
        const total = cards.length;
        const fullCircle = Math.PI * 2;

        cards.forEach((card: HTMLElement, i) => {
          const theta = angle + (i * fullCircle) / total;
          const x = Math.cos(theta) * radius;
          const y = 0;
          const z = 0;

          const depth = (z + radius) / (2 * radius);
          const scale = 0.8 + depth * 0.4;
          const opacity = 0.35 + depth * 0.65;

          card.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`;
          card.style.opacity = `${opacity}`;
          card.style.zIndex = `${Math.round(100 + z)}`;
          card.style.filter = `blur(${(2 - depth * 2).toFixed(1)}px) brightness(${0.8 + depth * 0.4})`;
        });
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  return (
    <section className="py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 text-center">
        <div className="mx-auto h-1 w-80 rounded-full bg-white/10 mb-6" />
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Luxury Redefined
        </h2>
      </div>

      <div
        className="relative mt-10 md:mt-14 flex items-center justify-center"
        style={{
          perspective: '1200px',
          height: 520,
          overflow: 'visible',
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute -z-10 h-[440px] w-[440px] rounded-full bg-brand-gold/10 blur-3xl"></div>
        <div
          ref={ref}
          className="relative [transform-style:preserve-3d] flex items-center justify-center"
          style={{
            transformOrigin: 'center center',
            willChange: 'transform',
          }}
        >
          {items.map((it) => (
            <article
              key={it.id}
              data-orbit-card
              className="shine absolute w-[260px] md:w-[300px] rounded-3xl glass-strong shadow-glow p-3 md:p-4 text-left transition-transform duration-500 ease-out"
            >
              <div className="relative h-[160px] md:h-[190px] rounded-2xl overflow-hidden mb-3">
                <img
                  src={it.hero}
                  alt={it.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 chip">{it.developer}</div>
                <div className="absolute bottom-3 right-3 text-[11px] px-2 py-1 rounded-full bg-black/40">
                  FOR SALE
                </div>
              </div>
              <h3 className="font-semibold leading-tight">{it.title}</h3>
              <p className="text-white/70 text-sm">{it.location}</p>
              <p className="text-brand-gold font-semibold text-sm mt-1">
                {`From ${it.priceLabel}`}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 h-1 w-80 rounded-full bg-white/10" />
    </section>
  );
}
