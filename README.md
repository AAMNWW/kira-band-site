# Kira Band — Next.js site

The Kira Band product page, ported from a single static HTML file to **Next.js 16 (App Router)** with the original design kept exactly as it was.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Set this before going live

| Variable | Why |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The production URL (e.g. `https://kiraband.com`). Used for the canonical link, Open Graph, sitemap, robots and JSON-LD. On Vercel it falls back to the project's production domain automatically. |

## What's inside

- **Pixel-perfect port**: `app/globals.css` is the original stylesheet unchanged. Only the font stack now points at self-hosted `next/font` (Onest, Geist Mono), plus a few small additions at the end of the file.
- **Light / dark mode**: dark by default for every visitor. The toggle in the nav switches to light and saves the choice to `localStorage`, and an inline boot script applies it before first paint, so the page never flashes the wrong theme.
- **Responsive**: all of the original breakpoints are kept (1000 / 900 / 860 / 820 / 720 / 640 / 600 / 480 px).
- **SEO**: Metadata API (title template, description, keywords, canonical, Open Graph, Twitter card, robots), a generated OG image and favicon, `sitemap.xml`, `robots.txt`, a web manifest, and JSON-LD (Organization, WebSite, Product with offer).
- **Performance**: `next/image` (AVIF/WebP, responsive `srcset`, lazy loading with the hero preloaded), self-hosted fonts, and a fully static prerendered page. The hero reveal runs as a CSS animation, so the LCP image doesn't wait for hydration.
- **Accessibility**: the original ARIA labels, alt text, focus styles and `prefers-reduced-motion` handling are all kept.

## Structure

```
app/          layout (metadata, fonts, theme boot), page, SEO routes, OG image, icon
components/   one file per chapter + small client islands (theme, colours, carousel, forms…)
lib/site.ts   site URL, copy constants, colour list
public/img/   product and lifestyle images
```
