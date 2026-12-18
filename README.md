# Bestshot · V3 landing

Static landing page. No build step, no framework, no dependencies beyond the bundled `lenis.min.js` (smooth scroll).

## Run it

The page loads images by relative path, so serve the folder rather than opening the file directly:

```
cd bestshot-v3-landing
python3 -m http.server 8080
# open http://localhost:8080
```

`bestshot-v3-landing-single.html` (next to this folder) is the same page with every image and font inlined, for quick previews. Edit this folder, not that file.

## Files

```
index.html              all markup, CSS and JS
lenis.min.js            smooth scroll
fonts/                  Satoshi Variable (roman + italic), the only typeface
img/g/                  hero and card photos (pass, duo, group, waiter, brunch)
img/c/                  square dish crops used in components and graphs
img/f/                  full dish photos used as demo backdrops
img/v/                  venue photos for the "Any context" slider
img/m/floor.webp        3D venue model (Playground card and the expand transition)
img/a/                  guest avatars
img/logo*.svg, mark.svg brand marks
```

## How index.html is organised

- **CSS**: tokens in `:root` (`--u` is the fluid unit, 1px on screens ≤1024px). Later rule blocks marked `round N` override earlier ones, so read the stylesheet from the bottom up when tracing a style.
- **Sections in order**: hero `#top` (bento, expands into the formula scene) → `#question` → `#idea` How it works (component demo `#demo` + engine graph `#dmG`) → `#xStack` stacked cards (Menuhub, Shared room, Waiter, Playground) → `#context` venue slider → `#guide` pricing → closing.
- **JS**: one script at the end. Shared helpers (`$`, `$$`, `mk`, `clamp`, `lerp`, `ease`), a single read/write `update()` loop driven by Lenis, `scene(el, fn)` for pinned scroll scenes, and `resizers` for layout on resize. Each section's behaviour lives in its own IIFE, headed by a `/* ———— … ———— */` comment.
- **The demo** (`02 How it works`): sample data (`D`, `PAIR`, `GU`) at the top of its IIFE, a small SVG graph renderer, one scene function per step in `SC`, and the screen timeline in `STEPS`. It plays while in view and pauses with `#dmPP`.

Respects `prefers-reduced-motion`.

## Waitlist

`api/waitlist.js` is a Vercel Function. Each signup is saved as a JSON file under `waitlist/` in the private Blob store **bestshot-waitlist** (Vercel → Storage), then emailed to bestshot_startup@proton.me through FormSubmit in the background. The store's token arrives as `BLOB_READ_WRITE_TOKEN`; locally, run `vercel env pull` and `vercel dev` to try the form.
