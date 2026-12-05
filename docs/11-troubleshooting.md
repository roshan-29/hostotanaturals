# 11. Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| Page won't scroll at all | Intro scroll lock didn't release | Check the console. The lock releases after the title rises (with a 1.8 s safety net). Reload the page. |
| Dashed "PLACEHOLDER" boxes | Media files not added yet | Add the files (see [06](06-media-pipeline.md)) |
| New frames don't show | `manifest.json` not updated, or browser cache | Run `npm run frames`, then hard-reload (Ctrl+Shift+R) |
| Scroll animation jumps / stutters | Frames still loading, or too large | Wait for loading; lower `WIDTH`/`QUALITY` in `scripts/extract-frames.mjs` |
| Visible box edge around video | Backdrop not graded to the exact page colour | Re-grade the clip; check the corners with an eyedropper |
| Title doesn't line up with the fruit | Intro tuning values | Adjust `--title-*` and `--clip-bottom` in `.intro__stage` |
| Intro shows still image, no video on phone | Autoplay blocked (low-power mode) | Expected behaviour: it shows the finished state |
| `npm run build` fails with a type error | TypeScript mistake | Read the file and line in the error and fix it |
| `npm run frames` says "ffmpeg not found" | ffmpeg not installed | Install it (`brew install ffmpeg`, `choco install ffmpeg`, `apt install ffmpeg`) |
| Port 3000 already in use | Another dev server running | Stop it, or run `npx next dev -p 3001` |
| Fonts look wrong | Font download failed at build | Rebuild with internet access |
