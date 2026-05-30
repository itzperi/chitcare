/**
 * Seeds a ready-to-view demo tour (no floor plan file required).
 * Run: node scripts/seed-demo-tour.mjs
 */
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { randomUUID } from "crypto";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const demoPlan = {
  walls: [
    { start: [0.05, 0.1], end: [0.95, 0.1], thickness_m: 0.15 },
    { start: [0.95, 0.1], end: [0.95, 0.9], thickness_m: 0.15 },
    { start: [0.95, 0.9], end: [0.05, 0.9], thickness_m: 0.15 },
    { start: [0.05, 0.9], end: [0.05, 0.1], thickness_m: 0.15 },
    { start: [0.05, 0.45], end: [0.55, 0.45], thickness_m: 0.15 },
    { start: [0.55, 0.1], end: [0.55, 0.55], thickness_m: 0.15 },
    { start: [0.55, 0.55], end: [0.95, 0.55], thickness_m: 0.15 },
    { start: [0.7, 0.55], end: [0.7, 0.9], thickness_m: 0.15 },
  ],
  rooms: [
    { id: "living", polygon: [[0.08, 0.13], [0.52, 0.13], [0.52, 0.42], [0.08, 0.42]], label: "living", confidence: 0.9 },
    { id: "kitchen", polygon: [[0.58, 0.13], [0.92, 0.13], [0.92, 0.52], [0.58, 0.52]], label: "kitchen", confidence: 0.9 },
    { id: "hall", polygon: [[0.08, 0.48], [0.52, 0.48], [0.52, 0.87], [0.08, 0.87]], label: "hallway", confidence: 0.8 },
    { id: "bed1", polygon: [[0.58, 0.58], [0.67, 0.58], [0.67, 0.87], [0.58, 0.87]], label: "bedroom", confidence: 0.85 },
    { id: "bed2", polygon: [[0.73, 0.58], [0.92, 0.58], [0.92, 0.87], [0.73, 0.87]], label: "bedroom", confidence: 0.85 },
    { id: "bath", polygon: [[0.58, 0.48], [0.67, 0.48], [0.67, 0.55], [0.58, 0.55]], label: "bathroom", confidence: 0.9 },
  ],
  openings: [],
};

// Dynamic import buildScene - use simplified inline scene for seed
function buildSimpleScene() {
  const scale = 0.01;
  const w = 1024;
  const h = 768;
  const ceilingHeight = 2.7;
  const toWorld = (p) => ({ x: p[0] * w * scale, y: 0, z: p[1] * h * scale });

  const walls = demoPlan.walls.map((wall) => ({
    start: toWorld(wall.start),
    end: toWorld(wall.end),
    height: ceilingHeight,
    thickness: 0.15,
  }));

  const rooms = demoPlan.rooms.map((r) => {
    const floorPolygon = r.polygon.map(toWorld);
    const xs = floorPolygon.map((p) => p.x);
    const zs = floorPolygon.map((p) => p.z);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minZ = Math.min(...zs), maxZ = Math.max(...zs);
    return {
      id: r.id,
      label: r.label,
      floorPolygon,
      center: { x: (minX + maxX) / 2, y: 0, z: (minZ + maxZ) / 2 },
      bounds: { minX, maxX, minZ, maxZ },
    };
  });

  const living = rooms.find((r) => r.label === "living") ?? rooms[0];
  const maxX = Math.max(...walls.flatMap((w) => [w.start.x, w.end.x]));
  const maxZ = Math.max(...walls.flatMap((w) => [w.start.z, w.end.z]));

  return {
    version: 1,
    metersPerUnit: 1,
    ceilingHeight,
    eyeHeight: 1.65,
    walls,
    rooms,
    furniture: [],
    spawn: { x: living.center.x, y: 1.65, z: living.center.z },
    bounds: { width: maxX, depth: maxZ },
  };
}

const id = randomUUID();
const slug = "demo-home";
const now = new Date().toISOString();
const scene = buildSimpleScene();

const tour = {
  id,
  slug,
  status: "ready",
  is_public: true,
  floor_plan_path: null,
  floor_plan_url: null,
  parsed_plan: demoPlan,
  scene_json: scene,
  metadata: { title: "Demo Home Tour", imageWidth: 1024, imageHeight: 768 },
  error_message: null,
  created_at: now,
  updated_at: now,
};

const dataDir = path.join(root, "data", "tours");
await mkdir(dataDir, { recursive: true });
await writeFile(path.join(dataDir, `${id}.json`), JSON.stringify(tour, null, 2));

console.log("\nDemo tour seeded!");
console.log(`  Local:  http://localhost:3000/t/${slug}`);
console.log(`  Tour ID: ${id}\n`);
