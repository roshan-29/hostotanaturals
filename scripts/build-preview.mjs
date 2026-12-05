// Builds a static, self-contained preview of the site into preview-out/ that
// works from any folder or URL (used for the shareable claude.ai preview).
// API routes are left out, so Order now shows "payments not switched on yet".
import { execSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const api = "app/api";
const parked = ".preview-api-parked";
const out = "preview-out";

if (existsSync(api)) renameSync(api, parked);
try {
  execSync("npx next build", { stdio: "inherit", env: { ...process.env, PREVIEW_EXPORT: "1" } });
} finally {
  if (existsSync(parked)) renameSync(parked, api);
}

rmSync(out, { recursive: true, force: true });
cpSync("out", out, { recursive: true });
rmSync("out", { recursive: true, force: true });

// Hosts that reserve "_" names: serve Next's files from assets/ instead.
renameSync(path.join(out, "_next"), path.join(out, "assets"));
for (const f of readdirSync(out)) if (f.startsWith("_") || f.startsWith("404")) rmSync(path.join(out, f), { recursive: true, force: true });

// Make every /_next/ path relative so the preview works under any base path.
function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = path.join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|js|css|txt)$/.test(f)) {
      let s = readFileSync(p, "utf8");
      const orig = s;
      if (f.endsWith(".css")) s = s.replaceAll("/_next/static/media/", "../media/");
      else s = s.replaceAll('"/_next/', '"./assets/').replaceAll("'/_next/", "'./assets/").replaceAll("(/_next/", "(./assets/");
      if (s !== orig) writeFileSync(p, s);
    }
  }
}
walk(out);
console.log(`Preview ready in ${out}/ (open index.html through any static server)`);
