# AZP Engineering Dossier — Master Design System

## 1. Positioning

The product communicates three connected identities:

1. **Head Software Engineer** — technical direction and delivery leadership.
2. **Software Solution Architect** — business-to-system translation and architecture boundaries.
3. **Hands-on Full-Stack Engineer** — practical implementation through production operations.

The site should feel like an audited engineering archive rather than a generic neon developer landing page.

## 2. Visual language

### Core metaphor

- Archive cover
- Engineering ledger
- Verified identity record
- Technical inventory
- Production case files
- Execution folders and audit console
- Career and education records
- Direct dispatch sheet

### Tone

- Elegant and controlled
- Technical but understandable
- Hacker-inspired, not game-like
- Editorial and tactile
- Professional enough for enterprise stakeholders

## 3. Color tokens

### Night Archive

| Token | Value | Use |
|---|---:|---|
| Desk | `#080B09` | Browser background |
| Paper | `#111712` | Primary page surface |
| Paper 2 | `#151D17` | Cards and ledgers |
| Ink | `#F1F4EB` | Primary text |
| Muted | `#96A095` | Supporting text |
| Rule | `#344039` | Borders and document rules |
| Acid | `#9FEF00` | Primary interaction and status |
| Red | `#FF625B` | Stamp and recording state |

### Paper Dossier

| Token | Value | Use |
|---|---:|---|
| Desk | `#D9DBD4` | Browser background |
| Paper | `#F4F1E6` | Primary page surface |
| Paper 2 | `#EBE7D9` | Cards and ledgers |
| Ink | `#111410` | Primary text |
| Muted | `#626A62` | Supporting text |
| Rule | `#AAA99D` | Borders and document rules |
| Acid | `#6FAE00` | Accessible green accent |
| Red | `#C8443F` | Stamp and recording state |

The acid accent is inspired by Hack The Box’s recognizable green direction, but its use is restrained to status, active state, selected text, and primary actions.

## 4. Typography

- Display: `Inter Display`, heavy and compressed through sizing/letter-spacing.
- Body: `Inter`.
- Technical labels: `DejaVu Sans Mono` or `Liberation Mono` fallback.
- Oversized titles use negative tracking and compact line height.
- Monospace is reserved for document metadata, IDs, logs, filters, and system states.

## 5. Motion hierarchy

### Level A — Narrative motion

- Archive cover opens with 3D Y-axis rotation.
- Hero name reveals through overflow masks.
- Project case files transition as one complete record.

### Level B — Functional motion

- Skills expand to reveal production context.
- Workflow logs appear sequentially.
- Navigation progress updates with scroll.
- Briefing transcript plays line by line.

### Level C — Ambient motion

- Portrait scan line.
- Capability ticker.
- Pointer spotlight on fine-pointer devices.

Never animate every component. Motion must communicate state, hierarchy, or progression.

## 6. Responsive rules

### Desktop, 1180px+

- Floating draggable navigation index.
- Two-column cover and detailed case-file layouts.
- Three-column technical inventory.

### Tablet, 641–1179px

- Navigation becomes a fixed bottom index.
- Cover can remain two columns at larger tablet widths, then collapses.
- Skill matrix becomes two columns.
- Case files and workflow panels stack.

### Mobile, 320–640px

- Single-column dossier pages.
- Compact fixed bottom navigation.
- Actions become full width.
- Project selector becomes a scrollable file list.
- Large titles use fluid type sizing.
- Dense tables become stacked records.

## 7. Accessibility

- All interactive elements require visible focus states.
- Color is never the only state indicator; status includes text and shape.
- The intro supports keyboard Enter, Space, and Escape.
- Motion is minimized through `prefers-reduced-motion`.
- The abstract portrait has an accessible label.
- The contact dispatch explicitly states that no data is stored.
- Text remains selectable and printable.

## 8. Content integrity

- Do not invent client testimonials, uptime claims, latency figures, skill percentages, or project results.
- Use only claims supported by Azis’s supplied profile.
- Skill records use qualitative production context instead of arbitrary percentages.
- Internal/client projects without a public URL must remain labeled as an internal or client record.
