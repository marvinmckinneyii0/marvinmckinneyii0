# Personal Brand V1.5 design system

## Institutional Renaissance Futurism

| Influence | Weight | Application |
| --- | ---: | --- |
| Institutional Futurism | 35% | Aligned page and project grids, graphite surfaces, restrained rules and a clear hierarchy |
| Intellectual Luxury | 25% | Editorial italic, generous spacing and bronze reserved for emphasis and interaction |
| Cinematic Modernism | 20% | Framed orbital artwork, deliberate tonal contrast and artwork treatments specific to each project |
| Renaissance Futurism | 15% | Serif emphasis and geometric illustration connect editorial tradition with technical curiosity |
| Afrofuturistic Modernism | 5% | A copper note in the SAINT artwork, asymmetric composition and measured geometric repetition |

Marvin's name leads. His consulting practice, projects and fiction appear together in Selected work, with their current status visible. The hero reserves a circular, bronze-bordered frame for the founder portrait. The ivory hero centers the portrait and positioning on mobile, then introduces the staircase photograph. Selected Endeavors uses graphite cover frames on Obsidian. About returns to Ivory and features the architectural façade photograph. Approach and the project brief remain available farther down the page.

## Tokens

The source of truth is `docs/styles.css`.

| Token | Value | Use |
| --- | --- | --- |
| Obsidian | `#101214` | Primary background, text on bronze buttons |
| Graphite | `#292D32` | Principles, brief, dialog and footer surfaces |
| Titanium | `#A5ABB1` | Muted text |
| Ivory | `#F1EEE6` | Primary text |
| Architectural Bronze | `#A38A60` | Primary action, selected filters and fine rules |
| Burnished Copper | `#986044` | Secondary, decorative use |
| Secondary text | `#D4D1C9` | Long-form and supporting copy |
| Border | `#42474D` | Nonessential dividers |
| Control border | `#82888E` | Interactive outlines |
| Focus | `#E5BA81` | Three-pixel keyboard outline |
| Hover and light accent | `#DDC49C` | Hover feedback and small accent text on Graphite |
| Error | `#FFB7A7` | Clipboard error |
| Success | `#BBE2C1` | Clipboard success |

Bronze on Obsidian is 5.69:1. Ivory is 16.19:1 on Obsidian and 11.95:1 on Graphite. Titanium on Graphite is 5.98:1. The light accent is 8.21:1 on Graphite. Control borders and focus on Graphite are 3.87:1 and 7.70:1. Keep Copper decorative and check new pairings against AA thresholds.

## Type and layout

Use the existing self-hosted Studio sans regular and bold for interface and prose, with Studio Serif italic for headline emphasis. The typefaces ship with the existing license. Body copy is 1 rem with 1.6 line height. Headlines scale with available width. Keep most prose below 56 characters per line. Use uppercase sparingly as a section label.

Use a shared 82 rem maximum content width, fluid page gutters from 1 to 5 rem, and section spacing from 3.5 to 7.5 rem. Use two columns where there is room for each column's content and stack the hero, intro, about and brief at narrow widths. Navigation wraps in reading order. Respect viewport safe areas.

## Components and motion

Use restrained borders, rectangular controls and native elements. Bronze-filled buttons indicate a primary action or selected filter. Text links retain underlines in prose. Aim for 44 px targets, including project and dialog controls. Show project status and category as text. Render project titles as links when verified destinations are configured. Standard cover frames are 16:9 and support a square crop. Use native radio controls, fieldsets and legends for the brief.

Portrait and cover images are static. Their frames reserve space for the asset. CSS transitions for controls and smooth scrolling are disabled under reduced motion. See the [asset guide](ASSET_GUIDE.md) for file paths, crop controls and source licenses.
