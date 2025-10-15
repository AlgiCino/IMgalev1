
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const dataPath = path.join((process as any).cwd(), 'data');
  const result = fs.existsSync(dataPath) ? fs.readdirSync(dataPath) : [];
  return NextResponse.json({ projects: result });
}
