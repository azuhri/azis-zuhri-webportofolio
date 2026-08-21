# Validation Record

## Automated checks

- `npm run build` completes with Vite 8 and the production bundle
- Server-render smoke tests cover the default English application and the expanded print state of interactive portfolio components
- English and Indonesian content have matching recursive schemas and stable record IDs
- Content counts: 13 skills, 10 projects, 4 workflow stages, 3 experience records, and 2 education records
- Project-media manifest contains 72 unique paths matching all 72 supplied JPEG files
- Local HTTP verification returns an image response for all 72 project screenshots
- CV download URL returns HTTP 200 with `application/pdf`
- The supplied CV file exists under `public/documentations/cv/`
- Source review covers language metadata updates, persisted preference, keyboard controls, focus states, reduced-motion behavior, and live-DOM print rendering
- Print geometry maps the 1440 × 1018 desktop canvas to A4 landscape without activating responsive screen breakpoints

## Manual release checks

- Confirm the EN/ID switch at desktop and mobile widths
- Confirm the CV button downloads as `Azis_Zuhri_Pratomo_CV_ATS.pdf`
- Inspect print preview in both languages and both themes; verify the profile photo and all ten project records are present
- Confirm A4 landscape, zero margins, background graphics enabled, and browser headers/footers disabled
- Check galleries, theme toggle, intro replay, project navigation, workflow logs, and contact draft
- Check `prefers-reduced-motion: reduce` and keyboard-only navigation
- Review at 320, 390, 768, 1024, and 1440 pixel widths before deployment

No automated browser engine is bundled with this repository, so pixel-level and native print-preview checks remain release-browser checks.
