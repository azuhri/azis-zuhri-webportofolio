# Validation Record

## Automated checks

- `npm run build` completes with Vite 8 and the production bundle
- Server-render smoke tests cover the default English application and the expanded print state of interactive portfolio components
- English and Indonesian content have matching recursive schemas and stable record IDs
- Content counts: 6 technical capability domains, 10 projects, 4 workflow stages, 4 experience records, 2 education records, and 3 organization/community records
- Project-media manifest contains 72 unique paths matching all 72 supplied JPEG files
- Local HTTP verification returns an image response for all 72 project screenshots
- CV download URL returns HTTP 200 with `application/pdf`
- The supplied combined CV and portfolio PDF exists under `public/documentations/cv/`; exact synchronization with the latest web context remains pending replacement of that older PDF asset
- Source review covers language metadata updates, persisted preference, keyboard controls, focus states, reduced-motion behavior, and live-DOM print rendering
- Print geometry maps the 1440 × 1018 desktop canvas to A4 landscape without activating responsive screen breakpoints

## Manual release checks

- Confirm the EN/ID switch at desktop and mobile widths
- Confirm both languages show all six capability domains, four experience records, two education records, and three organization/community records
- Confirm the CV button downloads as `Azis_Zuhri_Pratomo_CV_ATS.pdf`
- Confirm release notes disclose that the current downloadable PDF may predate the latest professional context until the asset is replaced
- Inspect print preview in both languages and both themes; verify the profile photo and all ten project records are present
- Confirm A4 landscape, zero margins, background graphics enabled, and browser headers/footers disabled
- Check galleries, theme toggle, intro replay, project navigation, workflow logs, and contact draft
- Check `prefers-reduced-motion: reduce` and keyboard-only navigation
- Review at 320, 390, 768, 1024, and 1440 pixel widths before deployment

No automated browser engine is bundled with this repository, so pixel-level and native print-preview checks remain release-browser checks.
