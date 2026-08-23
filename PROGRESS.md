# Migration progress

Tracking the port of `portfolio.html` (static reference, kept untracked in
the working tree) into the Next.js app. One checked box = one commit.

- [x] **1. Layout shell + nav + hero** — fonts (`next/font/google`), design
      tokens in `globals.css`, `ui/Container`, `ui/Button`, `layout/SiteNav`
      (mobile menu, scroll progress, active-link highlight), `hero/Hero` +
      `hero/SystemDiagram` (SVG request-lifecycle diagram with cursor
      parallax and click-to-navigate via `lib/navigation-events`).
- [x] **2. About** — intro copy + "working notes" side panel. Introduces the
      `ui/Section` primitive (numbered header + lede + content grid) reused
      by every section from here on.
- [x] **3. Experience** — commit-log master/detail (job list + detail pane),
      animated counters. Introduces `lib/inline-text.tsx` (`**bold**` /
      `{{268}}`-counter tokens for content authored in `lib/data/*.ts`) and
      `ui/Counter` (count-up, animates once per mount, respects reduced
      motion).
- [x] **4. Selected work** — case-study carousel (ticks, prev/next, swipe,
      keyboard arrows). Listens on the `lib/navigation-events` bus so the
      hero diagram's "payment provider" node can jump straight to stage 0.
- [x] **5. Engineering** — accordion stack of skill layers (measures each
      panel's natural height for the max-height transition), wired to the
      hero diagram's click-to-navigate events via `lib/navigation-events`.
- [x] **6. Education, résumé, contact, footer** — all static content built
      on the existing `Section`/`Button`/`Container` primitives, no new
      client interactivity. Footer's copyright year is computed server-side
      with `suppressHydrationWarning` rather than a client-only effect.
- [x] **7. Global interaction polish** — scroll-reveal on section entry
      (`hooks/useInViewOnce` + `ui/Reveal` for server-component sections;
      the three already-client sections use the hook directly on their own
      root) and magnetic button hover (`hooks/useMagnetic`, baked into
      `ui/Button` so every button gets it for free — this made `Button` a
      client component).
- [ ] **8. Pixel-diff pass** — side-by-side against `portfolio.html` in a
      browser; fix any spacing/color/type drift.

## Notable decisions

- **Styling: CSS Modules, not Tailwind.** The source design leans on custom
  properties, `clamp()`, grid, and keyframes that don't map cleanly to
  utilities. `globals.css` holds only shared tokens/resets; everything else
  is colocated as `Component.module.css`. Tailwind's `@import` was removed
  from `globals.css` so its preflight reset doesn't fight ours — the
  package stays installed but unused.
- **Fonts** are self-hosted via `next/font/google` (Fraunces w/ `opsz` axis,
  Public Sans, IBM Plex Mono) instead of the original Google Fonts `<link>`
  tags — same visual result, no external request.
- **Cross-component navigation** (hero diagram → engineering accordion /
  work carousel) uses a tiny `CustomEvent` bus (`lib/navigation-events.ts`)
  instead of the original's `window.__selectStackLayer` global, so the
  emitting and listening components stay decoupled.
