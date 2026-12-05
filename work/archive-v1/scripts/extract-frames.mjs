// Turns approved video clips into WebP frame sequences and writes
// public/media/manifest.json. Needs ffmpeg on PATH.
//
//   npm run frames
//
// Put source clips in media-src/ with these names (16:9, backdrop graded to the page colour):
//   media-src/process/leap-slice.mp4   media-src/process/cubes-land.mp4   media-src/process/spice-pour.mp4
//   media-src/product/jar-fill.mp4     media-src/product/lid-seal.mp4
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const FPS = 24;
const WIDTH = 1920;
const QUALITY = 78;

const scenes = {
  process: [
    ["leap-slice", "Scene 2a · Mangoes leap out and are sliced mid-air"],
    ["cubes-land", "Scene 2b · Skin-on cubes land in a pile"],
    ["spice-pour", "Scene 2c · Chilli, salt, mustard seeds and oil poured over"],
  ],
  jar: [
    ["jar-fill", "Scene 3a · Glass jar fills with red mango pickle", "product"],
    ["lid-seal", "Scene 3b · Gold lid seals the jar", "product"],
  ],
};

const manifest = {};
for (const [key, clips] of Object.entries(scenes)) {
  manifest[key] = [];
  for (const [id, label, folder = key] of clips) {
    const src = path.join("media-src", folder, `${id}.mp4`);
    const outDir = path.join("public", "media", folder, id);
    if (!existsSync(src)) {
      console.warn(`skip ${src} (not found, placeholder stays)`);
      continue;
    }
    rmSync(outDir, { recursive: true, force: true });
    mkdirSync(outDir, { recursive: true });
    execFileSync("ffmpeg", ["-loglevel", "error", "-i", src, "-vf", `fps=${FPS},scale=${WIDTH}:-2`, "-c:v", "libwebp", "-quality", String(QUALITY), path.join(outDir, "%04d.webp")], { stdio: "inherit" });
    const count = readdirSync(outDir).filter((f) => f.endsWith(".webp")).length;
    manifest[key].push({ id, label, dir: `/media/${folder}/${id}`, count, ext: "webp" });
    console.log(`${id}: ${count} frames`);
  }
}
writeFileSync(path.join("public", "media", "manifest.json"), JSON.stringify(manifest, null, 2));
console.log("wrote public/media/manifest.json");
