# 6. Media pipeline: making and adding photos and videos

Full prompts are in [`work/media-prompts.md`](../work/media-prompts.md).

## The method

1. **Keyframe stills first.** Make the first photo of a scene. Every next still
   is an **edit of the previous one** (same camera, light and set), so nothing jumps.
2. **Video between two stills.** Give the video tool a start frame and an end
   frame. Keep the camera locked off unless it's meant to move, use real
   gravity and real-time speed, and include no hands, no people and no text.
3. **Colour grade** the backdrop to exactly the page colour:
   - cream `#FFF3DF` for the intro
   - red `#A8161A` for scenes 2 and 3
4. **Quality check** every clip: no morphing objects, no drifting framing, no stray props.

## Tools

Any image and video AI that supports image editing and start/end-frame video
(for example Higgsfield, Kling, Veo or Runway). These cost credits, so always confirm the
budget before generating.

## Where files go

| Asset | Path | Format |
|-------|------|--------|
| Intro video | `public/media/intro/intro.mp4` (+ `intro-portrait.mp4`) | H.264 MP4, no audio, 16:9 (portrait 4:5) |
| Intro last frame | `public/media/intro/end.webp` (+ `end-portrait.webp`) | WebP |
| Crate + mango cut-out | `public/media/intro/foreground.webp` (+ portrait) | WebP with transparency |
| Process clips | `media-src/process/leap-slice.mp4`, `cubes-land.mp4`, `spice-pour.mp4` | MP4 16:9 |
| Jar clips | `media-src/product/jar-fill.mp4`, `lid-seal.mp4` | MP4 16:9 |
| Hanging mango | `public/media/product/mango-sway.mp4` + `mango-still.webp` | MP4 loop, 2:3 |

## Converting clips to frames

```bash
npm run frames
```

This runs `scripts/extract-frames.mjs`, which:

- extracts frames at 24 fps, 1920 px wide, as WebP (quality 78)
- saves them to `public/media/process/<clip>/0001.webp …` and `public/media/product/<clip>/…`
- writes `public/media/manifest.json` with the frame counts

The site reads `manifest.json` automatically, so no code change is needed.

## After adding the intro media

Line up the title with the real fruit. In `app/globals.css`, under
`.intro__stage`, adjust:

- `--title-top`: how high the title sits
- `--title-size`: how big it is
- `--title-drop`: how far below it starts
- `--clip-bottom`: where the title is cut off at the bottom

The goal is that the middle of the title sits on the top of the mango pile.

## Size tips

- Keep each clip short (2–4 s). 96 frames × ~80 KB ≈ 8 MB per clip.
- If the site feels heavy on phones, lower `WIDTH` (e.g. 1280) or `QUALITY` in the script.
