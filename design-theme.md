# PathBlocker AI — Deck Design Theme

## Concept
Dark, neon "game UI" aesthetic — mirrors the actual PathBlocker AI game's own look (cyan vs. magenta players), applied consistently across a slide deck. High contrast, glowing accents on a near-black background, subtle motion throughout.

## Colors
- Background: `#05070d` (near-black navy), radial gradient variant `#101a30 → #05070d` on title/closing slides
- Panel/card background: `#0f1524` / `#0d1220`
- Border/hairline: `rgba(70,224,255,0.22)` (translucent cyan)
- Text: ink `#eef2f8`, muted body `#8b97ab`
- Accent 1 (cyan, "Player 1" / primary): `#46e0ff`
- Accent 2 (magenta, "Player 2" / secondary): `#ff3fc6`
- Pruned/inactive state: `#3a4258` / `#5a6478` (desaturated slate)

## Typography
- Body font: Helvetica/Arial sans-serif
- Decorative/UI-mockup font: Orbitron (700/900 weight) — used only inside game-screen mockups to evoke the actual product's UI, not for slide body copy
- Type scale (1920×1080): title 64px, subtitle 40px, body 32px, small 26px
- Padding scale: top 100px, bottom 80px, sides 100px; title gap 48px, item gap 26px

## Layout patterns
- Left-align text blocks; two/three-column grids for comparison content (cards, tiers, stats)
- Bordered "panel" cards (`background:#0f1524; border:1px solid` translucent cyan; `border-radius:4px`) as the default content container — no drop shadows, glow instead of shadow
- Every card fills its full height — small illustrative diagrams (SVG line/node diagrams, bar charts, gauges) added to avoid dead space rather than oversized whitespace
- Center "connector" motifs (arrows, flow lines) linking two-sided content (In/Out, architecture boxes)

## Motion language
- Glow instead of drop-shadow: `box-shadow: 0 0 Npx rgba(accent, alpha)` pulsing via keyframes, intensifying on hover
- Hover states: card lifts (`translateY(-6px)`) + glow brightens; list rows nudge sideways (`translateX(8px)`) with a tinted background wash
- Entrance: staggered `fadeInUp` (translateY 28px→0, opacity 0→1) per text block
- Diagrams are alive, not static: traveling dots along SVG paths (`animateMotion`) tracing algorithmic flow (e.g. search order), staggered node pulses, dashed lines animating (`stroke-dashoffset`) to suggest data/connection flow, radar-ping rings for "single glance" states
- Looping ambient background: canvas-based particle field (dots + connecting lines, drifting, low opacity) on hero/section slides only, colored per-slide accent

## Component vocabulary
- Rounded-square icon tiles / circular node badges for diagrams (tree nodes, flow nodes) — flat fill or outlined ring depending on active/inactive state
- Dashed outline + reduced opacity = "inactive / pruned / not-yet-explored" state; solid + glow = "active / selected"
- Small mockups of the actual product UI (menu, HUD, game-over) built from the same color/type system to preview the real game without screenshots

## Tone
Casual, confident, technical — short declarative sentences, no marketing fluff, numbers and diagrams over prose.
