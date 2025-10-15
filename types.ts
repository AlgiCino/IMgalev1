
export interface Project {
  id: string;
  developer: string;
  name: string;
  slug: string;
  location: string;
  priceFrom?: string;
  image: string;
  gallery?: string[];
  video?: string;
  description: string;
  propertyType?: string;
  status?: string;
  completionDate?: string;
  amenities?: string[];
  coords?: [number, number];
  brochure?: string;
}

export type Developer = {
  id?: string
  name: string
  slug: string
  projects?: number
  description?: string
}
