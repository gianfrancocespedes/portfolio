# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Single-page personal portfolio for Gianfranco Céspedes, a **full-stack developer focused on backend (Node.js and Go)**. Static site with **no build step, no package manager, no tests, and no local dependencies** — styling is Tailwind CSS loaded from a CDN and compiled in the browser. All UI copy is in **Spanish**; keep new copy in Spanish.

The page content mirrors `CV_Gianfranco_Cespedes.pdf` in the repo root. **Employers and client names are deliberately excluded** — the site presents skills and technologies, not work history. Do not add company names, job titles, or client lists.

## Running

Serve the folder over HTTP: `python -m http.server 8000`. A server (rather than opening the file directly) matters for `<picture>`/`srcset` resolution and the CV PDF. There is nothing to build, lint, or test.

## Architecture

Two files carry everything:

- [index.html](index.html) — all content and all styling, as Tailwind utility classes plus a small `@layer components` block for repeated patterns. Sections are `#inicio`, `#perfil`, `#stack`, `#proyectos`, `#contacto`.
- [index.js](index.js) — mobile menu, scroll-based navbar background, scroll-spy for the active nav link, and the reveal-on-scroll animations.

### Tailwind setup

Tailwind is the **CDN build** (`cdn.tailwindcss.com`), which compiles at runtime in the browser. Its own docs advise against this for production — it adds ~100KB of JS and can flash unstyled content. This is a deliberate constraint to keep the project buildless; don't "fix" it by adding npm or a build step without being asked.

Three things in the `<head>` are load-order sensitive and must not be made `async`/`defer` or reordered:
1. A small plain-CSS `<style>` fallback, so the page degrades sanely if the CDN fails.
2. The Tailwind CDN script.
3. `tailwind.config`, which must run before content paints.

Breakpoints are **Tailwind defaults** (`sm` 640 / `md` 768 / `lg` 1024). The design is mobile-first.

The CDN build only emits opacity modifiers for values on its standard scale. `bg-base/95` and `bg-base/85` resolve; **`bg-base/98` silently does not** — no rule is generated, the element ends up transparent, and a full-screen overlay like the mobile menu then shows the page text straight through it. Stick to standard steps, and when a background looks wrong, check `getComputedStyle(el).backgroundColor` rather than trusting the class name.

### Component classes

Repeated patterns live in the `@layer components` block in [index.html](index.html) and are used by class name in the markup: `.tech` (stack tile), `.chip` (small tech tag), `.proyecto` (project card), `.contacto` (contact card), `.link-proyecto`, and `.glow` (hero background gradient). Prefer extending these over repeating long utility strings.

### Tech icons — all in one place

Every technology logo lives in **[assets/tech/](assets/tech/)**, one file per technology, named after it (`go.svg`, `postgresql.svg`, `nodejs.svg`, …). Most are SVG; three are PNG (`figma.png`, `vsc.png`, `notion.png`). Adding a technology means dropping a file here and referencing `./assets/tech/<name>.svg`.

**Do not hand-draw these paths.** An earlier pass did, and the shapes came out wrong in ways that are obvious next to the real mark (C++ drawn as a circle instead of a hexagon, NestJS missing its cat head, a misshapen PostgreSQL elephant). The reliable method is to take the official silhouette and recolor it:

```bash
curl -s -o icon.svg https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/<slug>.svg
# then wrap its <path d="..."> with fill="<brand color>"
```

Simple Icons slugs differ from the display name: `apachekafka`, `amazonwebservices`, `vuedotjs`, `cplusplus`. To check the result, build a page putting each local icon next to the official one (`filter: invert(1)` makes the black reference visible on dark) and screenshot it — comparing shapes side by side catches errors that eyeballing one icon alone does not.

Simple Icons ships each logo as a **single silhouette path**, so it carries shape but no color breakdown. Two-tone marks (HTML5, CSS3) need the layered treatment instead: dark shield, lighter right half, then the numeral split into a grey left half and a white right half — `html5.svg` is the reference to copy, and `css3.svg` must match it or the pair looks inconsistent side by side.

Do not eyeball those inner shapes. Redrawing the CSS3 "3" by hand produced an "E" three times running, because the giveaway is subtle: the top bar spans the full width (x 5.41→18.59) but the **middle bar starts inset at x 8.85**, and that left gap is the whole difference between a "3" and an "E". When a counter needs rebuilding, walk the official path's commands to dump its actual vertices and build from those numbers:

```python
tok = re.findall(r'[MmLlHhVvZz]|-?\d*\.?\d+', d)   # then track x,y per command
```

Where a mark needs a color the silhouette cannot encode (the white "C" and "+" inside the C++ hexagon), add those as separate explicit paths on top rather than redrawing the glyph.

**Watch for counters that read as transparent.** In a single-color silhouette, letterforms are holes, so on this dark background they show up dark instead of white — TypeScript's "TS" and the C++ glyphs both hit this. The fix is a plate behind the silhouette, not a redraw: `<rect width="24" height="24" fill="#FFFFFF"/>` before the colored path (inside the same `clip-path` group when the tile has rounded corners). Compare against the neighbouring tile — TypeScript sits next to JavaScript, so their plate shape, corner radius and letter color have to agree or the pair looks off.

When checking an icon after an edit, render it large (~230px) next to the official one — at tile size (40px) a malformed counter still reads as roughly right.

Two contrast constraints, since the background is **dark** (`#0b1120`): a dark-on-transparent logo (GitHub, Kafka, Railway) needs a light fill or it vanishes; and brand colors that are themselves dark (MySQL's `#4479A1`, Node's `#5FA04E`, IBM's `#1F70C1`) are lightened deliberately — don't "correct" them back to the official value without checking contrast at 40px, which is the size these actually render at. Icons drawn on the cyan accent button need the opposite treatment: that GitHub mark is inlined as SVG in the markup so it can take a dark fill.

`informix.svg` is deliberately the **IBM logo** — Informix has been an IBM product since 2001 and has no standalone mark in the icon sets. The tile label still reads "Informix". Don't swap in an invented lettermark.

There is no icon font: FontAwesome and ScrollReveal were both removed. UI glyphs (arrows, mail, menu) are inline SVG.

### JS coupling — read before renaming classes

[index.js](index.js) manipulates Tailwind classes directly, so markup and script must stay in sync:

- **Menu state** toggles `MENU_OPEN`/`MENU_CLOSED` arrays (`translate-x-full`, `opacity-0`, `invisible`). `translate-x-full` is the sentinel the code reads to decide open vs closed. **Never strip these classes to "let the `lg:` prefixes take over"** — the panel is `fixed inset-0`, so without them it becomes an invisible full-screen layer that swallows every click (Playwright reports it as `intercepts pointer events`), and losing the sentinel inverts the next toggle. The resize handler only fires on an actual breakpoint crossing and just calls `setMenu(false)`.
- **Navbar scroll state** toggles the `NAVBAR_SCROLLED` array (`bg-base/85`, `backdrop-blur-md`, …).
- **Active nav link** toggles `text-accent`/`bg-accent/10` against `text-slate-400`. Each `<li class="navbar__link">` needs `data-ref="<section id>"` matching a real section `id`, or the scroll-spy silently stops tracking it.
- **Reveal animations**: any element with `.reveal` starts at `opacity-0` and animates in when scrolled into view. Elements without the class simply render normally. The effect is skipped entirely when `prefers-reduced-motion` is set — don't reintroduce an animation that ignores it.

`MOBILE_BREAKPOINT` in the JS is 1024 and must match the `lg:` prefix used in the markup.

### Contact links

WhatsApp links by **username** (`wa.me/gianmcf2`), not by phone number, so the number is not published anywhere on the site. `wa.me` resolves a username path to `type=username` and shows `@handle`, but **it does not validate that the handle exists** — an unreserved name produces the same page as a real one, silently leading visitors to a dead chat. If the handle ever changes, update the `href` and the visible `<em>` together.

The footer year is set at runtime from `new Date().getFullYear()` into `#anio`; the hardcoded value in the HTML is only a fallback for when JS is unavailable.

## Projects section

The cards are **text-only, no screenshots**, and describe real repositories from `github.com/gianfrancocespedes`. Repos split into separate frontend and backend (`consultora143-*`, `pendly-*`, `regservices-*`) are presented as **one card for the project** with two links, rather than two cards.

## Assets

Every file under `assets/` is referenced by the page — the leftovers from the previous design (the `bg*` backgrounds, the old PNG/ICO favicons, `logo.*`, and the whole `projects/` screenshot folder) were deleted. They remain in git history if ever needed. Keep it that way: if a file stops being referenced, remove it rather than leaving it behind.

```
assets/
  tech/                        29 technology logos (see above)
  favicon.svg                  full <GC/> mark, 32px and up
  favicon-small.svg            compact "GC", declared for 16px
  apple-touch-icon.svg         iOS home screen, square + opaque
  profile.jpg / profile.webp   hero photo (same image, two formats)
  thumbnail.jpg                social preview, used only by the og:image meta
  CV_Gianfranco_Cespedes.pdf   download target
```

The favicon is the same `<GC/>` logotype as the navbar, as SVG. **Two variants on purpose**: the full mark turns to mush at 16px, so `favicon-small.svg` is declared with `sizes="16x16"` and the full one with `sizes="any"`, letting the browser pick. Both use `<text>` with the generic `monospace` stack rather than outlined paths — hand-drawing the glyphs produced a tangled mess, and every system resolves `monospace`.

The CV filename has **no spaces**, which avoids URL-encoding it in the `href`; the visitor-facing name lives in the `download` attribute instead. There is one copy only — replace this file in place when the CV changes.

`thumbnail.jpg` is a Playwright screenshot of the hero at exactly **1200×630** (the 1.91:1 ratio Open Graph and `summary_large_image` expect), and `og:image:width`/`height` must stay in sync with it. Regenerate it whenever the hero changes:

```js
const p = await b.newPage({ viewport:{width:1200, height:630}, deviceScaleFactor:1 });
// clear the .reveal animations first, or the hero captures mid-fade
await p.screenshot({ path:'thumbnail.jpg', type:'jpeg', quality:90 });
```

Capture as JPEG, not PNG — the same frame is 73 KB versus 281 KB with no visible difference, and oversized previews get rejected by some platforms.

The profile image sets `width`/`height` to the file's true 1944×2592 for aspect ratio only; CSS drives the rendered size.
