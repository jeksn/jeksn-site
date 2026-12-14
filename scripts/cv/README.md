# CV PDF

`public/cv/johan-eriksson-cv.pdf` is generated from `print.html`, which keeps
the Swedish application CV content and applies the site's type, palette and
section layout.

## Regenerate

Requires Chrome or Chromium. From the repository root:

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=2000 \
  --print-to-pdf="$PWD/public/cv/johan-eriksson-cv.pdf" \
  "file://$PWD/scripts/cv/print.html"
```

The fonts are loaded from `src/assets/fonts` relative to this file, so the
HTML works directly from disk.

## Notes

- Two explicit A4 pages; check both after editing.
- The content is in Swedish on purpose. Keep names, dates and project copy
  accurate.
- Colours: paper `#F8F7EF`, ink `#1B1B18`, hairlines at 18% ink.
- If the PDF gets longer than two pages, tighten spacing rather than shrinking
  body text below 9pt.
