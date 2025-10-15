import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Favorite Luxury Properties | Imperium Gate',
  description:
    'View your saved and favorited luxury properties from across Dubai. Keep track of your top choices for real estate investment with Imperium Gate.',
  openGraph: {
    title: 'My Favorite Luxury Properties | Imperium Gate',
    description: 'View your saved and favorited luxury properties from across Dubai.',
  },
  twitter: {
    title: 'My Favorite Luxury Properties | Imperium Gate',
    description: 'View your saved and favorited luxury properties from across Dubai.',
  },
};

export default function FavoritesPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center pt-24">
      <h1 className="text-4xl font-bold text-brand-gold">My Favorites</h1>
      <p className="text-white/70 mt-4">
        Your saved properties will appear here.
      </p>
    </div>
  );
}