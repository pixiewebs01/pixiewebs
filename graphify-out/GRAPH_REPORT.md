# Graph Report - PIXIE WEBSITE  (2026-11-25)

## Corpus Check
- 69 files · ~49,373 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: .css 19, .example 1, (none) 1)

## Summary
- 422 nodes · 913 edges · 25 communities (16 shown, 9 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `428b5d05`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- WorksPage.tsx
- package.json
- compilerOptions
- react
- originals/README.md
- particle-sphere.tsx
- ServiceDetailPage.tsx
- AGENTS.md
- CLAUDE.md
- react
- dependencies
- ScrollStroke.tsx
- [slug]/page.tsx
- WhyChooseUs.tsx
- text-roll.tsx
- postcss.config.mjs
- react
- @vercel/analytics
- scripts
- globe.tsx
- README.md
- react-dom@^19.3.1
- react-icons
- @tailwindcss/postcss@^4.3.4

## God Nodes (most connected - your core abstractions)
1. `react` - 30 edges
2. `Footer()` - 22 edges
3. `next` - 21 edges
4. `SideNav()` - 20 edges
5. `Logo()` - 19 edges
6. `ServiceDetailPage()` - 17 edges
7. `motion` - 17 edges
8. `compilerOptions` - 16 edges
9. `__OriginkitBase_Globe()` - 15 edges
10. `haptic()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `SERVICES` --calls--> `haptic()`  [EXTRACTED]
  components/Services.tsx → lib/haptics.ts
- `About()` --calls--> `AboutPage()`  [EXTRACTED]
  app/about/page.tsx → components/about/AboutPage.tsx
- `Home()` --calls--> `Footer()`  [EXTRACTED]
  app/page.tsx → components/Footer.tsx
- `Home()` --calls--> `Hero19()`  [EXTRACTED]
  app/page.tsx → components/originkit/hero-19.tsx
- `Home()` --calls--> `OurWork()`  [EXTRACTED]
  app/page.tsx → components/OurWork.tsx

## Import Cycles
- None detected.

## Communities (25 total, 9 thin omitted)

### Community 0 - "WorksPage.tsx"
Cohesion: 0.10
Nodes (35): Arrow(), clamp(), DELAY, Geo, lerp(), measure(), NICHE_ORDER, NICHES (+27 more)

### Community 1 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, @types/d3-geo@^3.1.1, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, @types/three@^0.187.0, @types/topojson-client@^3.1.5, typescript@^7.0.2 (+10 more)

### Community 2 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 4 - "react"
Cohesion: 0.06
Nodes (41): Home(), Arrow(), CATEGORIES, ContactCard(), EASE, Faq(), FAQ_LD, listMotion (+33 more)

### Community 6 - "particle-sphere.tsx"
Cohesion: 0.15
Nodes (20): Hero19(), MaskGroup(), MaskGroupProps, Orb(), ParticleSphere, COMPONENT_DEFAULTS, CURSOR_PHYSICS, extractDefaultValue() (+12 more)

### Community 7 - "ServiceDetailPage.tsx"
Cohesion: 0.23
Nodes (21): Arrow(), Breadcrumbs(), Cta(), EASE, Faqs(), Heading(), Line(), Lockup() (+13 more)

### Community 10 - "react"
Cohesion: 0.16
Nodes (14): AboutPage(), Arrow(), EASE, GLOBE_WORDS, Heading(), Line(), MARQUEE, STEPS (+6 more)

### Community 11 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, d3-geo@^3.1.2, lenis@^1.3.27, motion@^14.9.1, next@^16.4.6, react@^19.3.1, tailwindcss@^4.3.4, three@^0.187.0 (+8 more)

### Community 12 - "ScrollStroke.tsx"
Cohesion: 0.26
Nodes (12): build(), f(), Geo, KNOT_NUMS, knotPath(), loop(), mid(), Pt (+4 more)

### Community 13 - "[slug]/page.tsx"
Cohesion: 0.10
Nodes (32): metadata, montserrat, RootLayout(), viewport, dynamicParams, generateMetadata(), Props, Service() (+24 more)

### Community 14 - "WhyChooseUs.tsx"
Cohesion: 0.29
Nodes (8): clamp(), pad(), pt(), Reason, REASONS, sector(), smoothstep(), WhyChooseUs()

### Community 15 - "text-roll.tsx"
Cohesion: 0.32
Nodes (6): TextRoll(), cn(), clsx@^2.1.1, tailwind-merge@^3.7.0, clsx, tailwind-merge

### Community 17 - "react"
Cohesion: 0.07
Nodes (51): About(), metadata, Contact(), metadata, Arrow(), metadata, NotFound(), metadata (+43 more)

### Community 18 - "@vercel/analytics"
Cohesion: 0.33
Nodes (4): postcss@^8.5.32, @vercel/analytics@^2.0.1, postcss, @vercel/analytics

### Community 19 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, start

### Community 20 - "globe.tsx"
Cohesion: 0.17
Nodes (20): DotsConfig, Globe(), GlobeProps, latLngToPosition(), mapDensityUiToSpacing(), mapDetailToStepSize(), mapDotSizeUiToMultiplier(), mapDragSpeedUiToSensitivity() (+12 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `WorksPage.tsx`, `package.json`, `particle-sphere.tsx`, `ServiceDetailPage.tsx`, `react`, `dependencies`, `ScrollStroke.tsx`, `[slug]/page.tsx`, `WhyChooseUs.tsx`, `text-roll.tsx`, `react`, `globe.tsx`?**
  _High betweenness centrality (0.329) - this node is a cross-community bridge._
- **Should `WorksPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09615384615384616 - nodes in this community are weakly interconnected._
- **Why does `next` connect `react` to `package.json`, `react`, `particle-sphere.tsx`, `ServiceDetailPage.tsx`, `dependencies`, `[slug]/page.tsx`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14619883040935672 - nodes in this community are weakly interconnected._
- **Why does `motion` connect `ServiceDetailPage.tsx` to `WorksPage.tsx`, `package.json`, `react`, `react`, `dependencies`, `ScrollStroke.tsx`, `text-roll.tsx`, `react`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.056261343012704176 - nodes in this community are weakly interconnected._