# Audit Toolkit OSS

An independent, open-source, offline-first tool for reviewing internal controls, calculating weighted compliance, and tracking corrective actions. It uses vanilla HTML and JavaScript with no external dependencies and no server. No corporate information or production audit data is included.

## Quick start

1. Download or clone the repository.
2. Open `index.html` in a modern browser; keep `audit.js` in the same folder.
3. Load the fictional example or add your own generic controls.
4. Export JSON to save and re-import your session; export CSV to analyze the checklist in a spreadsheet.

No setup, cloud account or API key is required. The application runs in memory; **export your work before closing or reloading the page**.

## Scoring

Assign a weight of 1–5 to each control. Compliant = 1, partially compliant = 0.5, non-compliant = 0. Not assessed and not applicable are excluded from compliance. Weighted completion is assessed weight divided by applicable weight (assessed + pending). N/A is excluded from both metrics. An empty denominator displays a dash. Use documented judgment rather than interpreting the score as assurance.

## Privacy and limitations

The app makes no network requests and does not automatically retain session data. Exported files may contain confidential information; protect them under your organization's policies. Use generic references rather than attaching originals. CSV export neutralizes common spreadsheet formula prefixes; JSON preserves raw text. This initial version is not a substitute for professional audit methodology, access controls, encryption, or validation of evidence.

## Development

Run the unit tests with Node.js 18+:

```sh
node --test tests/audit.test.js
```

Contributions are welcome: bug reports, accessible UI improvements, scoring enhancements, translations, or new generic controls. Please never upload actual audit records, credentials, personal data, or employer-specific workpapers.

## Español

Herramienta independiente de código abierto para evaluar controles, ponderar el cumplimiento y dar seguimiento a acciones correctivas. Abre `index.html` junto a `audit.js`; no necesita instalación ni conexión. Exporta JSON antes de cerrar para conservar el trabajo y CSV para analizarlo en hojas de cálculo.

## Status

Initial release (v0.1.0). This is a new project; adoption and external contributions are not yet established. Licensed under MIT.
