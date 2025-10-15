
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const dataDir = path.join((process as any).cwd(), "data", "nakheel");
    const projects: any[] = [];

    // اجلب كل المجلدات داخل data/nakheel
    const folders = fs.readdirSync(dataDir);
    for (const folder of folders) {
      const folderPath = path.join(dataDir, folder);
      if (fs.statSync(folderPath).isDirectory()) {
        const files = fs.readdirSync(folderPath).filter(f => f.endsWith(".json"));
        for (const file of files) {
          const filePath = path.join(folderPath, file);
          const content = JSON.parse(fs.readFileSync(filePath, "utf8"));
          projects.push(content);
        }
      }
    }

    return Response.json(projects);
  } catch (error) {
    console.error("Error reading project data:", error);
    return Response.json({ error: "Failed to read project data" }, { status: 500 });
  }
}
