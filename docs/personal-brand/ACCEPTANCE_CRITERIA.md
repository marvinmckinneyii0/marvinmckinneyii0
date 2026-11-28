# Personal Brand V1.5 acceptance criteria

**Review status:** Ready for founder preview. Final acceptance awaits the external and device checks below. Production launch requires explicit approval.

| Requirement | Status | Evidence |
| --- | --- | --- |
| Purpose, factual content and information architecture preserved | VERIFIED | Compared the source with the starting commit. The four projects and their statuses, approach, project brief, biography and contact are present. The hero foregrounds the person and uses the approved positioning. |
| Links and existing functionality preserved | VERIFIED | Existing GitHub, LinkedIn and email URLs match the baseline. Internal anchors were checked. Playwright exercised all filters, all four dialogs, brief progression, back, reset and generated email links. Clipboard writing was exercised in Chromium. |
| No new major sections, invented personal facts, private details or framework migration | VERIFIED | Diff inspected. The site remains static with its original content structure, factual copy and artwork. |
| Institutional Renaissance Futurism with all five influences | VERIFIED | Rendered desktop and mobile views inspected. Grids and hierarchy dominate. Editorial serifs, framed composition, geometric linework and a restrained copper accent implement the supporting influences. See [design system](DESIGN_SYSTEM.md). |
| Approved palette, responsive typography and artwork presentation | VERIFIED | The approved tokens are used across the same layouts. The existing orbital and WarFox illustrations were preserved. Desktop and mobile captures confirm their placement. The repository contains no personal photograph. |
| Mobile and desktop presentation, no overflow, overlap or clipping | VERIFIED | Chromium and WebKit passed at 320, 375, 390, 430, 768, 1024, 1440 and 1920 CSS px. Chromium also passed 200% root text at 320 px. Full-page 390 and 1440 px Chromium captures were visually reviewed. |
| Internal links, assets and console | VERIFIED | Playwright resolved anchors and loaded the page assets with no failed HTTP responses or application console errors in the standard flows. The opt-in WebGL request failure scenario recovered to static art. |
| Tracking-parameter and Instagram bio URL compatibility | VERIFIED | The existing GitHub Pages URL returned HTTP 200 with UTM parameters. Both engines loaded and exercised the preview under the production path with UTM and tracking parameters. |
| GitHub destination | VERIFIED | Original destination returned HTTP 200. |
| LinkedIn destination end-to-end | BLOCKED | The original link is preserved. External verification returned HTTP 999 for the profile URL. |
| Contact link and email generation | VERIFIED | Existing mail destinations preserved. All 36 generated brief combinations passed. Browser checks verified the resulting mailto recipient, populated brief body and noscript email fallback. |
| Native mail app handoff | NOT TESTED | The preview runner has no configured end-user mail client. The site does not send email automatically. |
| Names, semantic structure, keyboard and visible focus | VERIFIED | Inspected the rendered accessibility tree. axe-core reported zero violations across four widths and open dialog, active question and result states. Playwright exercised the skip link, link focus, dialog Enter and Escape, focus return and brief focus changes. |
| Applicable contrast in the tested interface | VERIFIED | axe-core and WCAG ratio calculations. WarFox text over artwork required manual checking and has at least 5.50:1 against the darkest possible background composite. Readable text and interactive outlines use distinct tokens. |
| Reduced motion | VERIFIED | No motion or vendor fetch on load. Reduced-motion CSS disables smooth scrolling and transitions. Chromium verified opt-in play, pause and pausing when the system preference changed. |
| Screen reader and real devices, including Instagram | NOT TESTED | Automated accessibility-tree inspection, keyboard browser checks and iPhone 13 WebKit and Pixel 7 Chromium touch emulation were performed. Physical iOS Safari, Android Chrome, Instagram and dedicated screen readers were unavailable. |
| GitHub Pages configuration and base path | VERIFIED | Pages source confirmed as `main:/docs`. Preview checked under `/marvinmckinneyii0/` including the image, fonts, scripts and dynamic module imports. Pages config and profile README have no diff. |
| Build and existing tests | VERIFIED | Static HTTP serving succeeds. No build, linter or type checker is configured. Checked required files and JavaScript syntax, and ran the existing workflow's 36 brief cases. |
| No new critical runtime dependency issues, tracking or paid services | VERIFIED | Source diff reviewed. Existing local font and Three.js assets remain in use. QA tools were installed outside the repository. |
| No unrelated changes or production deployment | VERIFIED | Feature diff is limited to the website and its four handoff documents. Production uses the existing main branch source. |
| Metadata and local share asset | VERIFIED | Checked title, summary, canonical URL, Open Graph and card metadata, favicon and the served 1200 × 630 PNG. |
| Share platform rendering | BLOCKED | External scrapers need the production asset URL to exist. Preview and launch remain separate. |
| Lighthouse performance targets | VERIFIED | Both local lab presets met the four score targets. Field INP and other real-user metrics were unavailable. |
| Design, implementation, progress and acceptance evidence documented | VERIFIED | These four documents record the design, scope, checks and next actions. |

## Reproducible repository checks

```sh
node --check docs/planet.js
node --check docs/app.js
node --check docs/brief.js
sed -n '/node <<.JS./,/^          JS/p' .github/workflows/check-site.yml | sed 's/^          //' | bash
git diff --check main...HEAD
```

Run the preview from [PROGRESS.md](PROGRESS.md) for interactive checks at the Pages path.

## Lighthouse lab results

Lighthouse 13.6.0 and headless Chromium 156 against a local, uncompressed HTTP preview at the Pages base path. One run per preset with simulated throttling. Numbers use Lighthouse's display precision.

| Preset | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile 412 × 823 | 96 | 100 | 100 | 100 | 2.9 s | 0 | 10 ms |
| Desktop 1350 × 940 | 100 | 100 | 100 | 100 | 0.6 s | 0.001 | 0 ms |

Initial transfer was approximately 344 KiB including the illustration and three local font files. The 704 KiB of WebGL JavaScript stayed off the initial waterfall. The mobile LCP exceeds the 2.5 s good threshold in this lab run. Field INP was unavailable. Automated accessibility scores do not establish complete WCAG conformance.
