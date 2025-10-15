'use client';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapClientProps {
  markers: {
    id: string;
    title: string;
    developer: string;
    coords?: number[];
    price?: string;
    image?: string;
    location?: string;
    link?: string;
  }[];
}

function FlyToHandler() {
  const map = useMap();

  useEffect(() => {
    const handleFlyTo = (e: any) => {
      const { coords } = e.detail;
      if (Array.isArray(coords) && coords.length === 2) {
        const [lat, lng] = coords as [number, number];
        map.flyTo([lat, lng], 15);
      }
    };
    window.addEventListener('map:flyTo', handleFlyTo);
    return () => window.removeEventListener('map:flyTo', handleFlyTo);
  }, [map]);

  return null;
}

export default function MapClient({ markers }: MapClientProps) {
  return (
    <div className="w-full h-full relative z-0" style={{ zIndex: 0 }}>
      <MapContainer
        center={[25.2048, 55.2708]} // Dubai
        zoom={11}
        style={{ height: '100%', width: '100%' }}
      >
        <FlyToHandler />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((p) => {
          if (!p.coords || p.coords.length < 2) return null;
          return (
            <Marker key={p.id} position={p.coords as [number, number]}>
              <Popup>
                <div className="text-center">
                  <img
                    src={p.image || '/images/default-project.svg'}
                    alt={p.title}
                    className="w-32 h-20 object-cover rounded-md mb-2"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/images/default-project.svg';
                    }}
                  />
                  <strong className="block">{p.title}</strong>
                  <span className="text-xs text-gray-400 block mb-1">{p.location || 'Dubai'}</span>
                  <span className="text-sm text-brand-gold block mb-2">
                    {p.price || 'Price on request'}
                  </span>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold text-xs px-3 py-1"
                    >
                      View Project
                    </a>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}