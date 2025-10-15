
// data/projects.ts
// This file is now primarily for defining the Project type structure.
// Data is fetched via API routes to ensure scalability and consistency.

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

// The static PROJECTS array is deprecated. Components should fetch data from the API.
export const PROJECTS: Project[] = [];
