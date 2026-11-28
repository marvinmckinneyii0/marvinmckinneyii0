# Personal Brand V1.5 asset guide

The portrait and the four project records are configured in `docs/index.html`. Search for `hero-portrait` or the project identifier below. Each project record contains its public title, description, category and status, plus its cover and destination settings.

## Founder portrait

- Save the authentic photo as `docs/assets/images/profile/marvin-portrait.jpg`. Create the directory when the photo is available.
- Use a JPG at about 1200 × 1200 or larger. A portrait-oriented source is also fine if it leaves room around the face for the circular crop.
- Set `data-image="assets/images/profile/marvin-portrait.jpg"` on `.hero-portrait`. Keep `data-image-alt="Marvin McKinney"` for a straightforward portrait.
- Adjust `data-image-position` to move the crop. Start with `50% 45%`, then try a smaller second value if the image should show more of its upper portion. The first value controls the horizontal crop.
- The circle is fixed at 1:1 and uses `object-fit: cover`. The browser scales the photograph proportionally. The neutral circle remains visible with an empty or missing image.

## Official project covers and links

| Project | Identifier | Default repository path |
| --- | --- | --- |
| Savvy Analytics | `savvy` | `docs/assets/images/projects/savvy-analytics.webp` |
| SavvyClean / SAINT | `saint` | `docs/assets/images/projects/saint.webp` |
| Savvy Cortex | `cortex` | `docs/assets/images/projects/savvy-cortex.webp` |
| WarFox | `warfox` | `docs/assets/images/projects/warfox.webp` |

1. Export official covers at about 1280 × 720 for 16:9 or 1000 × 1000 for square. Keep important content away from the edges. JPG, PNG and WebP work in the same component. For JPG or PNG, save with the correct extension and use that exact filename in the setting.
2. Add the file under `docs/assets/images/projects/`. In the project's `.project-cover`, set `data-image` to its page-relative path, such as `assets/images/projects/saint.webp`. A leading slash would bypass the GitHub Pages repository prefix.
3. Set `data-image-alt` to a short description of information conveyed by the image. Use an empty value when the artwork is decorative or repeats the title. Use `data-image-ratio="16:9"` or `data-image-ratio="1:1"` and tune `data-image-position` with two percentages. The same settings work with every supported format.
4. Verify the official destination in a browser. Set the corresponding article's `data-destination` to the complete HTTPS URL. The project title becomes a link without a layout edit. Leave this setting empty to show an editorial project with no link.

The supplied preview uses empty image and URL settings, so it makes no missing-asset requests. A configured path that fails to load leaves the placeholder in place. To replace an active image, overwrite the file or update `data-image` if the filename or format changes.

## Editorial photography

These two architectural photographs set the mood in the hero and About. They are separate from the portrait and official project covers. The bundled versions were converted to grayscale WebP and had their metadata removed.

- `docs/assets/images/editorial/architecture-01.webp` comes from Su La Pyae’s [Concrete Facade of Brutalist Building](https://www.pexels.com/photo/concrete-facade-of-brutalist-building-18571275/).
- `docs/assets/images/editorial/architecture-02.webp` comes from Thierry Caccavale’s [Brutalist Architectural Staircase in Black and White](https://www.pexels.com/photo/brutalist-architectural-staircase-in-black-and-white-35327758/).

Both originals are available under the [Pexels License](https://www.pexels.com/license/). The photographs are decorative in this layout. If a future editorial image carries information, give it a descriptive alternative and record its source and license here.

## Preview and verification

1. Run the [local preview](PROGRESS.md#preview) from the branch. Test under `/marvinmckinneyii0/`.
2. Review 390 px and desktop widths. Check the circle, cover ratio, facial framing and important details in the artwork.
3. Check the browser Network panel for successful image responses. Confirm that no layout movement occurs as images appear. Check the accessible image name when the cover has descriptive text.
4. Tab to each enabled project title and follow it. Confirm projects with empty settings have no link or button. Test the work filters and brief once before opening or updating the review PR.
