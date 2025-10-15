
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

function getProjectsFromDeveloper(developer: string) {
  const projects: any[] = [];
  const dataDir = path.join((process as any).cwd(), 'data', developer);
  
  if (!fs.existsSync(dataDir)) {
    console.warn(`Directory not found for developer: ${developer}`);
    return [];
  }

  const entities = fs.readdirSync(dataDir, { withFileTypes: true });
  for (const entity of entities) {
    if (entity.isDirectory()) {
      const projectFolderPath = path.join(dataDir, entity.name);
      const projectFiles = fs.readdirSync(projectFolderPath).filter(f => f.endsWith('.json'));
      for (const file of projectFiles) {
        const filePath = path.join(projectFolderPath, file);
        try {
          const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
          projects.push({ ...content, developer: developer.charAt(0).toUpperCase() + developer.slice(1) });
        } catch (e) {
          console.error(`Error parsing JSON file: ${filePath}`, e);
        }
      }
    }
  }
  return projects;
}

function transformProject(p: any): any {
    const title = p.name || 'Untitled Project';
    const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const price = p.priceMinAED ? `AED ${p.priceMinAED.toLocaleString()}` : (p.price || 'Price on request');

    return {
        id: p.id || p.url || slug,
        title: title,
        developer: p.developer,
        location: p.location || 'Dubai',
        price: price,
        image: p.mainImage || (p.gallery && p.gallery[0]) || (p.images && p.images[0]) || '/images/default-project.svg',
        images: p.gallery || p.images || [],
        link: p.url,
        slug: slug,
        description: p.description || 'No description available.',
        tags: p.propertyTypes || [],
        type: p.propertyTypes?.[0] || 'N/A',
        status: p.status || 'N/A',
        features: p.amenities || [],
        map_url: p.map_url,
        contact_info: p.contact_info,
        rooms: Object.keys(p.bedrooms || {}),
        completionDate: p.completionDate || 'N/A',
    };
}


export async function GET() {
  try {
    const developers = ['damac', 'emaar', 'nakheel', 'sobha'];
    let allProjects: any[] = [];

    for (const dev of developers) {
        const devProjects = getProjectsFromDeveloper(dev);
        allProjects = [...allProjects, ...devProjects];
    }
    
    const transformedProjects = allProjects.map(transformProject);

    return NextResponse.json({ projects: transformedProjects });
  } catch (error) {
    console.error('Failed to fetch all projects:', error);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}
