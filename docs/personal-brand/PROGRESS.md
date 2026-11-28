# Personal Brand V1.5 progress

## Branch and state

- Branch `feature/personal-brand-v1.5`, based on `7408b105b0950eb655c4d0057829f6aa7b7b9a64`.
- Implementation audit and refresh complete. See [acceptance criteria](ACCEPTANCE_CRITERIA.md) for verified checks and external limitations.
- Production remains on the existing Pages source `main:/docs`.

## Milestones

1. Audited the clean baseline checkout, GitHub Pages configuration and production HTML. Captured Chromium baseline screenshots at 390 and 1440 px. Ran all existing syntax and guide checks.
2. Applied the visual system to every existing section, kept native controls and the project flows, and added canonical and social metadata. Added an on-demand WebGL load and reduced the hero SVG from 151,695 to 92,664 bytes using SVGO at precision 2.
3. Inspected the rendered page and corrected contrast on Graphite, control names and focus indicators. Captured full-page desktop and mobile screenshots. Latest check results are in [acceptance criteria](ACCEPTANCE_CRITERIA.md).

## Preview

From the repository root, start a local HTTP server that mirrors the Pages path:

```sh
preview_dir="$(mktemp -d)"
ln -s "$PWD/docs" "$preview_dir/marvinmckinneyii0"
python3 -m http.server 3000 --bind 127.0.0.1 --directory "$preview_dir"
```

Open `http://127.0.0.1:3000/marvinmckinneyii0/`. The page's canonical URL deliberately points to production. For interactive review, filter the projects and complete and copy a brief. Use the [asset guide](ASSET_GUIDE.md) to preview portrait and cover replacements and enable project destinations.

## Launch after explicit founder approval

Review the feature pull request and its checks. After approval, merge into `main` using the repository's normal merge policy, then wait for the existing GitHub Pages branch-source deployment from `/docs`. Verify the public base path, a tracking-parameter URL, project interactions, and the share-image URL after Pages reports a successful build. Request a platform recrawl if an existing share is still cached.

## Next action

Founder preview. Check the existing LinkedIn destination in a regular browser because external fetches returned HTTP 999. See the acceptance file for the remaining device, social and mail-client verification limits. Complete remaining launch checks only in the approved release sequence.

## Founder asset update

The portrait frame, four cover slots, neutral fallbacks, project destinations and two architectural photographs are ready for review. This revision replaces project dialogs with editorial copy and removes the planetary animation from the page. Portrait, official covers and official destination URLs are pending founder supply. The founder subsequently supplied mobile moodboard screenshots. The latest revision follows their light hero, dark Selected Endeavors and light About sequence, using the existing licensed photography as an alternative to the pictured source images.

## Strategic content correction

The founder’s latest directive supersedes previous venture and offering copy. The homepage now contains the approved project positioning, the four offerings, the expanded philosophy and revised biography. The website’s public project records remain centralized in the existing HTML. See the [content governance guide](CONTENT_GOVERNANCE.md) for status definitions, approval and future edits.

The founder approved `marvin@savvyanalytics.co` as the website contact address. The footer, direct email fallback, and generated project brief use it. The 36-case brief check verifies the new recipient.

## Booking integration

The hero's `#book-a-conversation` anchor in `docs/index.html` is the single source for the booking URL. Update its `href` to change all five placements. Visitors with JavaScript disabled can follow contextual links to the hero and open the same TidyCal page. The brief's booking link sends no response data. TidyCal's public page identified a free intro call. Duration and live availability were not verified, so the site states only that the intro call is complimentary. The site has no verified Instagram profile URL.
