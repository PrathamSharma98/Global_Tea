# Global_Tea — Optimization Report

## Bundle Analysis (Production Build)

| Chunk                     | Raw Size   | Gzipped   |
|---------------------------|------------|-----------|
| `react-globe.gl` + Three  | 1,798 kB   | 506 kB    |
| `index` (app code)        | 395 kB     | 126 kB    |
| CSS                       | 46 kB      | 8.7 kB    |
| **Total**                 | **2,239 kB** | **640 kB** |

## Applied Optimizations

### Code Splitting
- `react-globe.gl` and `three` manually chunked into a separate `globe.js` file via `vite.config.js` `manualChunks`
- Globe component wrapped in `React.lazy()` + `Suspense` — only loaded when Dashboard mounts

### CSS
- Tailwind CSS v4 JIT — generates only the classes actually used
- Google Fonts imported with `display=swap` to prevent render-blocking

### Images
- Globe textures loaded from CDN (`unpkg`) to avoid bundling large assets

## Planned Optimizations

- [ ] `react-window` virtual scroll for Events Feed (estimated -80ms interaction latency)
- [ ] `preconnect` hints for unpkg CDN and Google Fonts in `index.html`
- [ ] Compress globe textures and self-host (saves ~300ms cold-load on slow connections)
- [ ] Convert marquee ticker to CSS-only animation (remove JS scroll loop)
- [ ] Tree-shake Lucide React — import individual icons instead of barrel import
