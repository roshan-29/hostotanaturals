# 2. Setup: run the site on your computer

## What you need installed

| Tool | Why | Check it with |
|------|-----|---------------|
| Node.js 20 or newer | Runs Next.js | `node -v` |
| npm (comes with Node) | Installs packages | `npm -v` |
| Git | Gets the code, saves changes | `git --version` |
| ffmpeg (only for media work) | Turns videos into frames | `ffmpeg -version` |
| VS Code (recommended) | Code editor | |

## First time

```bash
git clone https://github.com/roshan-29/hostotanaturals.git
cd hostotanaturals
npm install
```

## Everyday commands

| Command | What it does |
|---------|--------------|
| `npm run dev` | Starts the site at http://localhost:3000. It reloads when you save a file. |
| `npm run build` | Makes the optimised production version (also checks for TypeScript errors). |
| `npm start` | Runs the production build (run `npm run build` first). |
| `npm run frames` | Turns video clips in `media-src/` into image frames (see [06](06-media-pipeline.md)). |

## Environment variable

| Name | Example | Needed for |
|------|---------|-----------|
| `NEXT_PUBLIC_SITE_URL` | `https://hostotanaturals.in` | Correct links for Google (canonical URL, sitemap). Set it when deploying. |

Create a file `.env.local` in the root with that line for local testing. Never
commit `.env` files (they are in `.gitignore`).

## Git workflow (simple version)

1. `git pull` to get the latest code.
2. Make a branch: `git checkout -b my-change`.
3. Edit, test with `npm run dev`.
4. `git add -A && git commit -m "Short description"`.
5. `git push -u origin my-change`, then open a Pull Request on GitHub.
6. After review, merge into `main`.
