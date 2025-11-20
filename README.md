# Maersk Q2 2025 Case Study React App

## Overview

Two-column layout: left shows full PDF, right shows analysis text. Clicking reference [3] highlights the target phrase on page 15.

## Setup

1. Place the original PDF file named `Maersk Q2 2025 Interim Report (1).pdf` into the `public/` folder (same name, including spaces and parentheses).
2. Install dependencies:

```powershell
npm install
```

3. Start dev server:

```powershell
npm start
```

Open http://localhost:5173 (Vite default) if it does not open automatically.

## Highlight Feature

Click the [3] reference button in the analysis panel. This calls `highlightText('Gain on sale of non-current assets, etc', 15)` via the PDF viewer ref. The utility `highlightTextInPage` performs multi-span, case-insensitive matching to find the entire phrase and applies a semi-transparent yellow background (rgba(255,255,0,0.4)). Use the Clear button to remove current highlight.

Optional Enhancements Implemented:

- Multi-span & case-insensitive phrase matching.
- Clear highlight button.
- Page load progress indicator (sticky) showing loaded pages count.
- Highlight logic supports passing empty phrase to only clear marks.

## Notes

- Simple span matching: if the phrase splits across spans it may not highlight (acceptable per requirements). Adjust logic in `src/utils/highlightText.js` for advanced matching.
- Ensure the PDF filename matches exactly or update the path in `PDFViewer.js`.
