# Graph Report - PIXIE WEBSITE  (2026-11-26)

## Corpus Check
- 70 files · ~49,908 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 25 file(s) not represented in the graph (top: .css 20, .example 1, (none) 1)

## Summary
- 425 nodes · 918 edges · 18 communities (12 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9bfc42d3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- OurWork.tsx
- package.json
- compilerOptions
- react
- originals/README.md
- particle-sphere.tsx
- ServiceDetailPage.tsx
- AGENTS.md
- CLAUDE.md
- react
- WorksPage.tsx
- [slug]/page.tsx
- WhyChooseUs.tsx
- postcss.config.mjs
- react
- globe.tsx
- README.md

## God Nodes (most connected - your core abstractions)
1. `react` - 31 edges
2. `next` - 22 edges
3. `Footer()` - 21 edges
4. `SideNav()` - 19 edges
5. `Logo()` - 18 edges
6. `motion` - 18 edges
7. `ServiceDetailPage()` - 17 edges
8. `compilerOptions` - 16 edges
9. `__OriginkitBase_Globe()` - 15 edges
10. `haptic()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `ServiceList()` --calls--> `serviceHref()`  [EXTRACTED]
  components/services/ServicesOverview.tsx → lib/services.ts
- `Services()` --calls--> `ServicesOverview()`  [EXTRACTED]
  app/services/page.tsx → components/services/ServicesOverview.tsx
- `About()` --calls--> `AboutPage()`  [EXTRACTED]
  app/about/page.tsx → components/about/AboutPage.tsx
- `AboutPage()` --calls--> `whatsappLink()`  [EXTRACTED]
  components/about/AboutPage.tsx → lib/contact.ts
- `Home()` --calls--> `OurWork()`  [EXTRACTED]
  app/page.tsx → components/OurWork.tsx

## Import Cycles
- None detected.

## Communities (18 total, 6 thin omitted)

### Community 0 - "OurWork.tsx"
Cohesion: 0.15
Nodes (18): Arrow(), clamp(), DELAY, Geo, lerp(), measure(), NICHE_ORDER, NICHES (+10 more)

### Community 1 - "package.json"
Cohesion: 0.05
Nodes (52): TextRoll(), cn(), dependencies, clsx@^2.1.1, d3-geo@^3.1.2, lenis@^1.3.27, motion@^14.9.1, next@^16.4.6 (+44 more)

### Community 2 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 4 - "react"
Cohesion: 0.06
Nodes (38): Home(), Arrow(), CATEGORIES, ContactCard(), EASE, Faq(), FAQ_LD, listMotion (+30 more)

### Community 6 - "particle-sphere.tsx"
Cohesion: 0.23
Nodes (15): COMPONENT_DEFAULTS, CURSOR_PHYSICS, extractDefaultValue(), mapCursorStrengthUiToMultiplier(), mapLinear(), mapParticleSizeUiToInternal(), mapScaleUiToMultiplier(), mapSpeedUiToInternal() (+7 more)

### Community 7 - "ServiceDetailPage.tsx"
Cohesion: 0.24
Nodes (20): Arrow(), Breadcrumbs(), Cta(), EASE, Faqs(), Heading(), Line(), Lockup() (+12 more)

### Community 10 - "react"
Cohesion: 0.16
Nodes (14): AboutPage(), Arrow(), EASE, GLOBE_WORDS, Heading(), Line(), MARQUEE, STEPS (+6 more)

### Community 12 - "WorksPage.tsx"
Cohesion: 0.12
Nodes (28): build(), f(), Geo, KNOT_NUMS, knotPath(), loop(), mid(), Pt (+20 more)

### Community 13 - "[slug]/page.tsx"
Cohesion: 0.09
Nodes (34): metadata, montserrat, RootLayout(), viewport, metadata, Services(), dynamicParams, generateMetadata() (+26 more)

### Community 14 - "WhyChooseUs.tsx"
Cohesion: 0.11
Nodes (21): MaskGroup(), MaskGroupProps, Orb(), ParticleSphere, Arrow(), ICONS, MORE, pad() (+13 more)

### Community 17 - "react"
Cohesion: 0.07
Nodes (49): About(), metadata, Contact(), metadata, Arrow(), metadata, NotFound(), metadata (+41 more)

### Community 20 - "globe.tsx"
Cohesion: 0.17
Nodes (20): DotsConfig, Globe(), GlobeProps, latLngToPosition(), mapDensityUiToSpacing(), mapDetailToStepSize(), mapDotSizeUiToMultiplier(), mapDragSpeedUiToSensitivity() (+12 more)

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `OurWork.tsx`, `package.json`, `particle-sphere.tsx`, `ServiceDetailPage.tsx`, `react`, `WorksPage.tsx`, `[slug]/page.tsx`, `WhyChooseUs.tsx`, `react`, `globe.tsx`?**
  _High betweenness centrality (0.333) - this node is a cross-community bridge._
- **Should `OurWork.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14736842105263157 - nodes in this community are weakly interconnected._
- **Why does `next` connect `react` to `package.json`, `react`, `ServiceDetailPage.tsx`, `[slug]/page.tsx`, `WhyChooseUs.tsx`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05117845117845118 - nodes in this community are weakly interconnected._
- **Why does `motion` connect `ServiceDetailPage.tsx` to `package.json`, `react`, `react`, `WorksPage.tsx`, `react`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06127946127946128 - nodes in this community are weakly interconnected._