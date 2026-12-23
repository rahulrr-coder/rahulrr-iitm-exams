# IITM End Term study tracker

Practice every available scored End Term PYQ by week and solving pattern for the January 10, 2027 exam. The original question images have answers hidden until revealed. Progress is saved in the browser and can be exported or synced.

| Subject | End Term questions | Papers | Coverage |
|---|---:|---:|---|
| Statistics 1 | 187 | 12 | Aug 2022 – Sep 2026 |
| Python | 213 | 11 | Apr 2023 – Sep 2026 |

The underlying bank retains older quiz questions; the study screens select End Term questions only. Each available question is linked to an archetype, with a target for pattern learning and a complete practice set. Weeks with no questions in the available papers are labelled accordingly. Week tags and difficulty are curated estimates.

## Pages

- `index.html`: progress and week navigation
- `stat1.html`, `python.html`: week ladders, archetypes and question view
- `core.html`: ranked pattern index
- `cram.html`, `notes.html`: revision references

## Data and extraction

`data/<subject>.json` contains question rows, `data/<subject>_archetypes.json` contains pattern groups, and `data/manifest.json` configures the exam and focus weeks. Original redacted question crops are stored in `questions/<subject>/`.

- `tools/extract.py`: Statistics PDFs → question images (`PDF_ROOT` sets the source folder)
- `tools/extract_python.py <PYQ root> <raw.json>`: Python PDFs → images and raw answers
- `tools/build_python.py`, `tools/build_python_all.py`: Python classification and pattern data
- `tools/build_notes.py`: Markdown notes → `notes.html`
