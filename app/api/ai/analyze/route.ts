import { NextResponse } from 'next/server';
import { analyzeProjectDescription } from '@/services/geminiService';

export async function POST(req: Request) {
  try {
    const { description } = await req.json();

    if (!description) {
      return NextResponse.json({ error: "Description is required" }, { status: 400 });
    }
    
    const result = await analyzeProjectDescription(description);
    return NextResponse.json({ result });
  } catch (error) {
    console.error("Error analyzing project:", error);
    return NextResponse.json({ error: "Failed to analyze project" }, { status: 500 });
  }
}