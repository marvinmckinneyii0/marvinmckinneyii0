# Personal Brand V1.5 content governance

Use the latest founder-approved strategy when updating public copy. Review the website as Marvin McKinney’s multidisciplinary personal brand, with ventures as examples of the work.

| Approved public name | Positioning | Status |
| --- | --- | --- |
| Marvin McKinney | Multidisciplinary thinker, entrepreneur, technologist and creator | Personal brand |
| Savvy Analytics | AI and data strategy consulting and technology solutions | Active venture |
| SAINT | Self-healing data intelligence infrastructure, initially focused on marketing agencies | In development |
| Savvy Cortex | Intelligent systems research and governed autonomous infrastructure | In development |
| WarFox | Original speculative science-fiction intellectual property and universe | In development |

SAINT is the sole public name. Remove the former cleaning-product brand, its spaced variant, combined names and any “formerly” or “also known as” qualifiers. Historical commits and unrelated internal identifiers are outside the public naming requirement. Use **Savvy Cortex** with a space.

## Savvy Analytics offerings

The approved offerings are AI Strategy & Roadmaps, Business Solutions & Automation, Custom Software & AI Implementation, and AI-Enhanced Website Development. Their current public descriptions live in the Savvy Analytics article in `docs/index.html`. HVAC and home services are target markets within that broader offering.

## Status and claims

- **Active venture** identifies an operating venture and its currently offered services.
- **In development** identifies ongoing work. Describe goals with wording such as “under development,” “designed to” or “intended to.” Release and availability claims require founder confirmation.
- **Planned** identifies approved future work. **Exploratory** identifies an idea under evaluation. Neither implies delivery or a launch date.
- **Retired** identifies an identity or offering withdrawn from public positioning. Remove it from the page, metadata, asset labels and public guides.

Founder approval is required for new claims, metrics, commitments, venture statuses, destinations, official artwork and production publication. Keep private roadmaps, unpublished story details and operational information out of public copy.

## Update and review

1. Edit the relevant record in `docs/index.html`. Each `data-project` article contains the name, headline, description, category and status alongside the cover and destination settings.
2. Check the title, description, Open Graph copy, placeholder text, image alternatives, navigation labels and public docs for conflicting or retired terminology.
3. Add founder-supplied assets and verified URLs using the [asset guide](ASSET_GUIDE.md). Leave absent values empty. Test both the placeholder and configured states.
4. Render at mobile and desktop widths. Verify headings, wrapping, keyboard controls, filters, brief, assets and links.
5. Submit the feature branch for founder review. Publish only after explicit approval.

## Voyage Dallas interview

Add a secondary text link in the About section near “More on LinkedIn.” Use the label “Read my Voyage Dallas interview” and link to the publisher’s article URL without campaign or social tracking parameters.

```html
<a class="text-link" href="https://voyagedallas.com/interview/hidden-gems-meet-marvin-mckinney-of-savvy-analytics/">Read my Voyage Dallas interview</a>
```

If a date is useful, credit Voyage Dallas and use the article’s publication date, July 18, 2024. Present the interview as press coverage. Keep current venture positioning grounded in the founder-approved copy even where the interview describes an earlier period. Verify the link at mobile and desktop widths before publishing.
