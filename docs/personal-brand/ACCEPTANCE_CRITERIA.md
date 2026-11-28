# Personal Brand V1.5 acceptance criteria

**Original refresh review status:** Ready for founder preview. Final acceptance awaits the external and device checks below. Production launch requires explicit approval.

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

The original verification above includes the previous project dialogs and orbital hero. The [founder asset update](#founder-asset-update) supersedes those interface checks.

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

## Founder asset update

| Requirement | Status | Evidence |
| --- | --- | --- |
| Static circular portrait and neutral default | VERIFIED | 1:1 and 50% radius confirmed in Chromium and WebKit at all eight review widths. No portrait request in the default configuration. |
| Four aligned cover placeholders and optional square format | VERIFIED | 16:9 checked in both engines at all review widths. Fixture configuration verified square framing. |
| Configured JPG, PNG and WebP | VERIFIED | Browser tests loaded all three formats, checked alternative text, object-fit and the portrait focal point, and verified the original frame geometry. An intentionally missing cover retained the placeholder. |
| Destination settings | VERIFIED | Empty settings produce zero project links or buttons. A fixture HTTPS destination produces a link with the same card geometry. Malformed and non-web values do not produce links. |
| Existing filters, contact and project brief | VERIFIED | Browser checks exercised all filters and a complete brief on both engines. Existing CI script checks and 36 brief cases passed. The no-JavaScript page retains all four project features and a direct email link. |
| Responsive and accessible updated preview | VERIFIED | Chromium and WebKit passed at 320, 375, 390, 430, 768, 1024, 1440 and 1920 px. No default application console errors. axe-core reported zero violations in Chromium at three widths and with test assets and a project link configured. Desktop and mobile renders were visually reviewed. |
| Editorial photography and asset handoff | VERIFIED | Two optimized local Pexels photos rendered in the hero and About. Sources, licenses and exact configuration steps are recorded in the [asset guide](ASSET_GUIDE.md). |
| Updated moodboard composition | VERIFIED | The supplied screenshots guide the ivory portrait hero and landscape photograph, dark project features and ivory About. Existing licensed architectural photos are used in the editorial image slots. |
| Founder-supplied images and destinations | NOT TESTED | The actual portrait, covers and destination URLs await supply. Test fixtures confirmed the replacement flow. |

The updated preview scored 100 for all four Lighthouse 13.6 categories on both simulated presets. Mobile LCP was 0.9 s, CLS was 0 and TBT was 0 ms. Desktop LCP was 0.2 s, CLS was 0.003 and TBT was 0 ms. These are local lab measurements.

## Strategic content correction

| Requirement | Status | Evidence |
| --- | --- | --- |
| Exact How I Think headline | VERIFIED | Visible heading normalized to “Think Big. Start Small.” in Chromium and WebKit. |
| Broad philosophy | VERIFIED | Source and render show Envision, Build and Evolve, followed by explicit application across five disciplines. |
| All four Savvy Analytics offerings | VERIFIED | Four approved descriptions in the article. The native disclosure opens and closes by keyboard in both engines. |
| Broad Savvy Analytics positioning | VERIFIED | The card describes an AI and data strategy consultancy. The existing brief retains home services as one visitor context. |
| SAINT sole product name | VERIFIED | The SAINT heading, cover placeholder, About references and asset guide use the current name. |
| Retired branding removed | VERIFIED | Case-insensitive source search found no former cleaning-oriented brand name or spaced variant in the website and its guides. |
| Self-healing data infrastructure positioning | VERIFIED | The SAINT card uses the approved headline and description and identifies the initial market. |
| SAINT development status | VERIFIED | The description says under development and the status says In development. |
| Savvy Cortex direction | VERIFIED | The approved text describes intelligent systems and governed autonomy as development objectives. |
| WarFox intellectual property and creative direction | VERIFIED | The approved 22nd-century premise and creative formats are present with explicit development status. |
| Multidisciplinary biography | VERIFIED | About connects analytical foundations, entrepreneurship, intelligent systems, writing, worldbuilding and continuous learning. |
| Active and planned work distinguished | VERIFIED | Active venture appears only on Savvy Analytics. Three remaining projects are marked In development. |
| Portrait and cover placeholders | VERIFIED | The circular portrait and four configurable cover frames remain. The project placeholders use plain typographic labels. |
| Existing functionality | VERIFIED | Filters, project brief, noscript email fallback, configured destinations and image replacements passed browser checks. The 36 existing brief cases passed. |
| Approved aesthetic | VERIFIED | Desktop and mobile captures show the retained photography, ivory and obsidian sequence, and editorial type. |
| Static art | VERIFIED | No new motion or WebGL requests in the browser checks. |
| Responsive layout | VERIFIED | Chromium and WebKit passed at 320, 375, 390, 430, 768, 1024, 1440 and 1920 px. Axe reported zero violations in scanned Chromium states. |
| Links and images | VERIFIED | All 16 existing link destinations and both editorial image URLs match baseline. Internal anchors and local files resolve. Images decoded in both engines. |
| GitHub Pages compatibility | VERIFIED | Preview ran under the existing repository base path. Relative asset loading and configured fallback checks passed. |
| Content governance | VERIFIED | The [content governance guide](CONTENT_GOVERNANCE.md) records positioning, status definitions, review and publication rules. |
| Production deployment | VERIFIED | Changes were prepared and checked on the feature branch. The existing main branch remains the Pages source. |

The actual founder-supplied cover art, portrait and destination URLs remain pending. Previously documented external and real-device limitations still apply.

## Booking integration

| Requirement | Status | Evidence |
| --- | --- | --- |
| Approved destination and complimentary intro call | VERIFIED | TidyCal returned HTTP 200 at the approved URL and identified the page as the founder's free intro call. |
| Exact appointment duration and live availability | NOT TESTED | The public page response confirmed the title but did not expose appointment length. A rendered browser check could not load the page because of certificate trust in the runner. The site omits duration and availability. |
| Hero, contact, project, brief and footer links | VERIFIED | One canonical hero URL supplies four contextual links. Browser checks confirmed the exact destination and navigated all five links with an intercepted TidyCal route. |
| Internal navigation | VERIFIED | Let’s Connect reaches Contact and Explore My Work targets Selected Endeavors. |
| Original project and brief behavior | VERIFIED | Tests exercised the services disclosure, filters, image configuration and all 36 generated brief cases. The booking request contained no questionnaire data. |
| Responsive layout and accessibility | VERIFIED | Chromium and WebKit checked the site at all eight widths. Axe reported zero violations in the scanned Chromium states. Desktop and mobile previews were captured. |
| Static integration and deployment safety | VERIFIED | GitHub Pages base path works. The integration adds no booking script, embed, widget, or tracker. Review remains on the feature branch. |
| Instagram destination | BLOCKED | The founder has not supplied a verified Instagram profile URL. LinkedIn, GitHub and email remain available. |
