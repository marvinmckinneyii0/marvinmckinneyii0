# Personal Brand V1.5 implementation plan

## Baseline

- Public profile repository `marvinmckinneyii0/marvinmckinneyii0`. Default branch `main`, starting commit `7408b105b0950eb655c4d0057829f6aa7b7b9a64`. The checkout was clean before the feature branch was created.
- The GitHub Pages API reported branch-source deployment from `main:/docs`. The public HTML matched the starting commit and the site responded under `/marvinmckinneyii0/`. `.nojekyll` and relative asset URLs keep the site buildless.
- The homepage is HTML, CSS and vanilla JavaScript. `app.js` runs filters, project dialogs and the brief UI. `brief.js` generates the brief locally. `planet.js` uses vendored Three.js. No package manifest, bundler, analytics script, stylesheet linter or type checker was present.
- The page contains a hero, four projects, an approach section, a brief, a biography and contact links. The hero and WarFox use existing illustrations. The navigation and footer use page anchors, two existing LinkedIn links, GitHub and public contact mail links. The dialogs and brief also generate contextual mail links. The public page has no Instagram destination or separate contact backend.
- Existing CI checks required files, parses three scripts and exercises all 36 brief permutations. Baseline syntax and 36 cases passed. Chromium baseline images were captured at 390 and 1440 px with reduced motion enabled.
- The baseline led with the consulting role and orange/olive styling. Mobile navigation hid three destinations. The WebGL modules loaded on entry, even under reduced motion. The page lacked a canonical URL and a share image.

## Priorities

| Priority | Work | State |
| --- | --- | --- |
| P0 | Preserve all sections, project information, destinations, contact flows, and the Pages path | Implemented and locally exercised |
| P0 | Lead with Marvin's name, introduce the signature palette and hierarchy, and keep mobile navigation accessible | Implemented and visually inspected |
| P0 | Check contrast, keyboard focus, reduced motion, responsive layout and key flows | See acceptance evidence |
| P1 | Reframe existing art, tune cards and brief, and add canonical and sharing metadata | Implemented |
| P1 | Reduce initial transfer by deferring the 704 KiB of WebGL modules until play and optimizing the hero SVG | Implemented |
| P2 | Verify social platform rendering and real in-app browser behavior when available | See remaining limitations |

## Implementation decisions

The static architecture, CI, Pages configuration, GitHub profile README, public email and external destination URLs stay in place. The base-path preview mirrors GitHub Pages. The branch changes only the existing page, its local style and behaviors, its presentation assets and these handoff notes. Tooling for validation is external to the repository.

The hero uses the approved headline as positioning alongside existing areas of work. The About heading reuses existing copy. Artwork, filters and project dialogs remain, including development status. A reference to internal operations was removed from the public Savvy Cortex description. The share card uses the public name and existing artwork.

Main risks are responsive text at narrow widths, scripted focus changes, browser WebGL availability, external URL access from CI-like clients, and cache behavior after a future Pages publish. Keep launch approval separate from preview review.

## Founder asset directive

The asset directive supersedes the original orbital hero and project dialogs. The page now has a circular portrait placeholder and rectangular project covers with optional square framing. Project descriptions, categories and statuses stay visible in native HTML, and project titles become links only when a destination is configured. The existing configuration needs no build step. Files, editing steps, and editorial photo rights are in the [asset guide](ASSET_GUIDE.md).
