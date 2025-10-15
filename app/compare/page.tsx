import ComparisonTool from '@/components/ComparisonTool';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compare Dubai Luxury Properties | Imperium Gate',
  description:
    'Side-by-side comparison of up to 4 luxury properties in Dubai. Analyze features, prices, and amenities to make an informed decision with Imperium Gate.',
  openGraph: {
    title: 'Compare Dubai Luxury Properties | Imperium Gate',
    description: 'Side-by-side comparison of luxury properties in Dubai.',
  },
  twitter: {
    title: 'Compare Dubai Luxury Properties | Imperium Gate',
    description: 'Side-by-side comparison of luxury properties in Dubai.',
  },
};

export default function ComparePage() {
  return <ComparisonTool />;
}