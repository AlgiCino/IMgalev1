'use client';
import Image from 'next/image';

interface MediaCarouselProps {
  images: { src: string; alt: string }[];
}

export default function MediaCarousel({ images }: MediaCarouselProps) {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="w-full overflow-x-auto snap-x snap-mandatory">
      <div className="flex gap-4 p-2">
        {images.map((image, index) => (
          <div key={index} className="flex-shrink-0 w-80 h-56 snap-center relative rounded-lg overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 80vw, 320px"
            />
          </div>
        ))}
      </div>
    </div>
  );
}