# Azis Zuhri Pratomo — Interactive Engineering Dossier

A responsive React + Vite portfolio for Azis Zuhri Pratomo, S.Tr.Kom., aligned with the supplied CV and project documentation.

## Included experience

- English and Indonesian content, with English as the first-visit default
- Saved language preference and `?lang=en` / `?lang=id` URL overrides
- CV-aligned profile, 13 listed skills, three experience records, and two education records
- Ten project case files: five described in the CV and five screenshot-documented products
- All 72 supplied project screenshots connected to their case galleries
- Direct ATS-labelled CV download sourced from `public/documentations/cv/`
- Print output sourced from the live portfolio DOM, preserving the active theme, profile photo, component styling, and every portfolio record
- Dark **Night Archive** and light **Paper Dossier** themes
- Accessible intro controls, keyboard support, focus states, and reduced-motion behavior
- Responsive desktop, tablet, and mobile layouts

The interface keeps the existing engineering-dossier design system. Motion behavior is refined using the reference site's interaction principles: staggered entry, restrained viewport reveals, shallow pointer tilt, screenshot parallax, and concise state transitions. It does not reproduce the reference site's visual identity or media.

## Content integrity

The CV is the source of truth for identity, skills, employment history, education, roles, dates, and named case-study technologies. Employer names are intentionally not inferred because they are absent from the supplied CV.

The 2026 WISE, Hatch, Argo Learning, Celestia, and Viatelecom records use only behavior visible in the supplied screenshots. Where the CV does not identify a role, date, impact metric, or stack for a product, the interface labels it as screenshot-backed documentation instead of presenting an unsupported claim.

The downloadable source is the supplied combined CV and portfolio PDF. The browser download name is `Azis_Zuhri_Pratomo_CV_ATS.pdf` to match the requested action label.

## Technology

- React 19
- Vite 8
- Framer Motion 13
- Lucide React
- Plain CSS design tokens and responsive rules

## Run locally

Node.js `^20.19.0` or `>=22.12.0` is recommended.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Primary source files

```text
src/
├── App.jsx
├── styles.css
├── data/
│   ├── content.js
│   └── projectMedia.js
├── i18n/
│   └── copy.js
├── motion/
│   └── variants.js
└── components/
    ├── ArchiveIntro.jsx
    ├── BriefingPanel.jsx
    ├── ContactDispatch.jsx
    ├── DossierNav.jsx
    ├── IdentityCard.jsx
    ├── LanguageToggle.jsx
    ├── ProjectDeck.jsx
    ├── ProjectVisual.jsx
    ├── SkillsMatrix.jsx
    ├── ThemeToggle.jsx
    └── WorkflowConsole.jsx
```

Profile and portfolio records live in `src/data/content.js`, shared interface copy in `src/i18n/copy.js`, and screenshot paths in `src/data/projectMedia.js`.

## Preview and intro controls

The archive cover is shown once per browser session. These query parameters bypass it for development or screenshots:

```text
?skipIntro=1
?intro=skip
```

The floating navigation can replay the intro. Use `?lang=id` to open the Indonesian version directly.

## Contact and print behavior

The contact form builds a prefilled `mailto:` draft and does not submit data to a server.

Printing uses the same component markup and design tokens as the live portfolio. A short-lived print state expands every skill, project, and workflow record, resolves scroll animations to their visible state, includes the profile photo, and preserves the currently selected language and dark or light theme. The interactive state is restored after the print dialog closes.

The print stylesheet maps the portfolio's 1440 px desktop canvas proportionally onto A4 landscape with zero page margins, so print media does not fall through a tablet breakpoint. For the closest browser output, enable background graphics and disable browser-generated headers and footers in the print dialog.

## Design source of truth

See `design-system/MASTER.md` for the preserved visual tokens and component rules.
