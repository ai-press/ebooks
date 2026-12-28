# Design for Additive Manufacturing

<img src="./cover.png" alt="Design for Additive Manufacturing cover" width="220" align="right" />

*Thinking in Layers, from Prototype to Production Part*

- **Author:** AI Press Editorial
- **Publisher:** AI Press
- **Language:** `en` | **Edition:** `screen` | **Packaged:** 2026-12-27 22:17 UTC
- **License:** See [`LICENSE`](./LICENSE) (book prose/diagrams: CC BY-NC-SA 4.0; companion code: MIT)

> **About This Book (AI Disclosure):** This book and its companion materials were created with AI assistance under automated verification pipelines and provided as-is without warranty. Benchmarks, hiring trends, and API details change rapidly—verify critical production or career decisions against official primary documentation.

## Included Ebooks & Artifacts

| File | Description | Size | SHA-256 (prefix) |
| :--- | :--- | ---: | :--- |
| [`design-for-additive-manufacturing-thinking.pdf`](./design-for-additive-manufacturing-thinking.pdf) | 6x9in Typst PDF ebook (PDF/UA-1) | 3.25 MB | `6ac488f3086f` |
| [`design-for-additive-manufacturing-thinking.epub`](./design-for-additive-manufacturing-thinking.epub) | EPUB3 ebook (WCAG 2.2 / A11y 1.1) | 394.4 KB | `80f0157b17e3` |
| [`design-for-additive-manufacturing-thinking-cover-wrap.pdf`](./design-for-additive-manufacturing-thinking-cover-wrap.pdf) | Print cover wrap PDF (back + spine + front + bleed) | 167.0 KB | `317b61b8bb9a` |
| [`design-for-additive-manufacturing-thinking-companion.zip`](./design-for-additive-manufacturing-thinking-companion.zip) | Runnable companion code archive | 165.8 KB | `7e6a59089795` |
| [`cover.png`](./cover.png) | High-resolution book cover | 78.4 KB | `fa4731efeff1` |
| [`web/index.html`](./web/index.html) | Responsive Web HTML reader (17 pages, GitHub Pages ready) | 1.63 MB | `9e6f5a38c190` |

## Contents

**Part 1: Foundations: Deciding When to Print and How Layers Behave**
1. Should You Print This Part at All? The Redesign-or-Lose Economics
2. Choosing the Right Process Family Without Guesswork
3. Layer Physics, Build Orientation, and Why Printed Parts Snap

**Part 2: Core Mechanics: Redesigning Geometry for Layers, Load Paths, and Cellular Efficiency**
4. Geometry That Survives the Build Plate: Overhangs, Supports, and Trapped Powder
5. Topology Optimization and Generative Design: Inside the Algorithm and Beyond the Mesh
6. Lattices and Metamaterials: Engineering Empty Space for Stiffness, Impact, and Heat

**Part 3: Real-World Craft & Production: Post-Processing, Qualification, Economics, and Supply Chains**
7. The Printer Is Only the Middle Third: Post-Processing and Hybrid Manufacturing
8. Fatigue, Computed Tomography, and Certifying Safety-Critical Parts
9. Production Economics, Digital Inventory, and Honest Sustainability

## Running the Companion Code

All chapter scripts, Wrong-Way failure demos, exercises, and `pytest` smoke tests are packaged in the companion zip:

```bash
unzip "design-for-additive-manufacturing-thinking-companion.zip"
cd "design-for-additive-manufacturing-thinking-companion"
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# macOS / Linux:      source .venv/bin/activate
pip install -r requirements.txt
python data/generate_data.py   # Regenerate deterministic synthetic datasets
python run_all.py              # Run all chapter scripts and verify outputs
pytest -q                      # Verify all chapter scripts & solutions pass
```

## Converting to Different Formats (PDF, EPUB, Kindle, DOCX, Web)

### 1. Standalone Conversion From the Packaged EPUB (Works Anywhere)

Using [Calibre](https://calibre-ebook.com/) (`ebook-convert`) or [Pandoc](https://pandoc.org/) directly inside `release/`:

```bash
# EPUB -> PDF
ebook-convert "design-for-additive-manufacturing-thinking.epub" "design-for-additive-manufacturing-thinking-converted.pdf" --pdf-page-margin-left 54 --pdf-page-margin-right 54

# EPUB -> Kindle (AZW3 / MOBI)
ebook-convert "design-for-additive-manufacturing-thinking.epub" "design-for-additive-manufacturing-thinking.azw3"
ebook-convert "design-for-additive-manufacturing-thinking.epub" "design-for-additive-manufacturing-thinking.mobi"

# EPUB -> Microsoft Word (DOCX)
pandoc "design-for-additive-manufacturing-thinking.epub" -o "design-for-additive-manufacturing-thinking.docx"
```

Or run the bundled helper script:

```powershell
.\convert.ps1 epub-to-pdf
.\convert.ps1 epub-to-azw3
.\convert.ps1 epub-to-docx
```

### 2. For Maintainers With the Full `manuscript/` Source (`build_ebook.py`)

When rebuilding directly from the full book repository (containing `../manuscript/`) with `build_ebook.py` (set `BUILD_EBOOK_PY` and `EBOOK_PYTHON` if not in the default plugin path):

**Windows PowerShell:**
```powershell
.\convert.ps1 pdf                    # 6x9in Screen PDF (Typst PDF/UA-1)
.\convert.ps1 print-pdf              # Print-ready PDF (asymmetric gutter + cover wrap)
.\convert.ps1 epub                   # Standard EPUB3 (WCAG 2.2 / A11y 1.1)
.\convert.ps1 kindle-epub            # KDP / Kindle KFX-safe EPUB3
.\convert.ps1 web                    # Responsive Web HTML (add -Pyodide for live Python)
.\convert.ps1 all                    # Rebuild EPUB3 + PDF + Web and refresh release/
```

**macOS / Linux:**
```bash
./convert.sh pdf
./convert.sh print-pdf
./convert.sh epub
./convert.sh kindle-epub
./convert.sh web
./convert.sh all
```

**Direct `build_ebook.py` CLI commands (run from the book root directory):**
```bash
# Screen PDF (6x9in Typst PDF/UA-1)
python "$BUILD_EBOOK_PY" . --formats pdf --edition screen --no-qa-pages

# Print-Ready PDF + Full Cover Wrap (back + spine + front + 0.125in bleed)
python "$BUILD_EBOOK_PY" . --formats pdf --edition print --paper-stock cream --print-wrap --no-qa-pages

# Validated EPUB3
python "$BUILD_EBOOK_PY" . --formats epub

# Kindle / KDP KFX-Safe EPUB3
python "$BUILD_EBOOK_PY" . --formats epub --kindle-safe

# All formats (EPUB3 + PDF + Web HTML)
python "$BUILD_EBOOK_PY" . --formats epub,pdf,web --no-qa-pages
```
