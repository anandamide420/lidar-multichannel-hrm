# LIDAR multichannel HRM: manuscript landing page

Landing page for the manuscript **"LIDAR enables multichannel high resolution melting and short amplicon quantification"**
by Kevin McKernan, Caleb McKernan, Brendan Kane, Nathan Houde, Juliana Carvalho and Yvonne Helbert (Medicinal Genomics, Beverly, MA, USA).

Styled as a sibling of the [3D LIDAR TYM plate viewer site](https://anandamide420.github.io/tym-3d-lidar-plate-viewer/): same slate palette, top bar, pill links (Zenodo / Nostr / Bitcoin Etch), download buttons and slide-out Giscus comments drawer.

> **Status: pre-launch, private.** This repository is private, GitHub Pages is **not** enabled, and the page is marked `noindex`.
> On a personal GitHub plan, a Pages site built from a private repository is still publicly reachable, so do not enable Pages until the manuscript is ready to be public.

## What's on the page

- Title, authors and affiliation, with the graphical abstract as the hero image
- Abstract (the approved rewrite from the KM-edited copy, verbatim)
- Key results strip: only values that appear verbatim in the abstract
- Prominent **Open the interactive plate viewer** button, linking to the bundled `viewer/LIDAR_Viewer_Publication_V84_HF.html`
- Figure gallery: Figures 1–8 and Supplementary Figures S1–S10, with captions taken verbatim from the manuscript and supplement; click a figure to enlarge
- Downloads: manuscript and supplement PDFs (v8.51 KM-edited versions), graphical abstract PDF, the viewer, every data CSV, `HF_Spike_RBD.fasta`, `Data_guide.md`, and a ZIP of all source data
- Links bar with "coming soon" placeholders for Zenodo, Nostr (Primal) and the Bitcoin Mempool etch
- "Cite this" block with a placeholder DOI
- Comments drawer (Giscus), disabled until the repository is public
- Light/dark theme toggle (dark by default, like the TYM site)

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The landing page |
| `links.js` | **The one place to fill in** Zenodo / Nostr / Bitcoin links, the DOI, the citation line and the Giscus settings |
| `assets/style.css`, `assets/site.js` | Styling and behaviour |
| `figures/` | Graphical abstract and all figure images (PNG, plus SVG where available) |
| `viewer/` | Interactive LIDAR publication plate viewer (single self-contained HTML file) |
| `downloads/` | Manuscript and supplement PDFs, and `LIDAR_source_data.zip` |
| `downloads/data/` | Individual CSVs, FASTA and data guide |
| `robots.txt` | Disallows all crawlers (pre-launch) |
| `.nojekyll` | Serve files as-is on GitHub Pages |

Static only, no build step. It works by opening `index.html` directly from disk (`file://`) or from any static server.

## Launch checklist

1. **Fill in `links.js`**: set the `url` for `zenodo`, `nostr` (Primal link) and `bitcoin` (Mempool transaction link). An empty `url` shows "coming soon"; a filled one becomes a live link. Set `doi` for the "Cite this" block, and adjust `citation` if needed.
2. **Manuscript PDFs**: the downloads currently use the v8.51 KM-edited PDFs (`LIDAR_v8.51_main_KM-edits.pdf` and `LIDAR_v8.51_supplement_KM-edits.pdf`). If a newer version is final, replace `downloads/LIDAR_manuscript.pdf` and `downloads/LIDAR_supplement.pdf` (keep the same file names).
3. **Remove noindex**: delete the `<meta name="robots" content="noindex, nofollow" />` line in `index.html`, and change `robots.txt` to `Disallow:` (nothing after the colon) or delete the file.
4. **Enable comments**: make the repository public first, turn on Discussions, install the [Giscus app](https://github.com/apps/giscus), then get `repoId` and `categoryId` from <https://giscus.app>. Put them in `links.js` and set `giscus.enabled: true`.
5. **Make the repository public**: Settings → General → Danger Zone → Change visibility.
6. **Enable GitHub Pages**: Settings → Pages → Source: Deploy from a branch → Branch `main`, folder `/ (root)`. The site will be at `https://anandamide420.github.io/lidar-multichannel-hrm/`.

## Source

Built from the v8.51 review package. Figures, data and the viewer come from that package unchanged. The abstract is the approved version from the KM-edited manuscript.
