# Muscles of Steel

<img src="./cover.png" alt="Muscles of Steel cover" width="220" align="right" />

*The Mechanical Design of Modern Robots and Humanoids*

- **Author:** AI Press Editorial
- **Publisher:** AI Press
- **Language:** `en` | **Edition:** `screen` | **Packaged:** 2026-12-27 02:45 UTC
- **License:** See [`LICENSE`](./LICENSE) (book prose/diagrams: CC BY-NC-SA 4.0; companion code: MIT)

> **About This Book (AI Disclosure):** This book and its companion materials were created with AI assistance under automated verification pipelines and provided as-is without warranty. Benchmarks, hiring trends, and API details change rapidly—verify critical production or career decisions against official primary documentation.

## Included Ebooks & Artifacts

| File | Description | Size | SHA-256 (prefix) |
| :--- | :--- | ---: | :--- |
| [`muscles-of-steel-the-mechanical-design-of-modern.pdf`](./muscles-of-steel-the-mechanical-design-of-modern.pdf) | 6x9in Typst PDF ebook (PDF/UA-1) | 4.60 MB | `12b6c8abeb79` |
| [`muscles-of-steel-the-mechanical-design-of-modern.epub`](./muscles-of-steel-the-mechanical-design-of-modern.epub) | EPUB3 ebook (WCAG 2.2 / A11y 1.1) | 519.9 KB | `966102e83126` |
| [`muscles-of-steel-the-mechanical-design-of-modern-cover-wrap.pdf`](./muscles-of-steel-the-mechanical-design-of-modern-cover-wrap.pdf) | Print cover wrap PDF (back + spine + front + bleed) | 150.4 KB | `c61cb31206c8` |
| [`muscles-of-steel-the-mechanical-design-of-modern-companion.zip`](./muscles-of-steel-the-mechanical-design-of-modern-companion.zip) | Runnable companion code archive | 341.2 KB | `5891c4e5cf5f` |
| [`cover.png`](./cover.png) | High-resolution book cover | 61.3 KB | `d8710b232384` |
| [`web/index.html`](./web/index.html) | Responsive Web HTML reader (20 pages, GitHub Pages ready) | 2.55 MB | `07caa44f334f` |

## Contents

**Part 1: Foundations: Anatomy, Forces, and the Heat Wall**
1. The Skeleton Beneath the Skin: Links, Joints, and Honest Kinematics
2. Why Every Gram at the Wrist Costs You Twice: Statics, Inertia, and the Torque Budget
3. Torque Is Cheap, Heat Is Expensive: Inside Brushless Electric Motors

**Part 2: Core Mechanics: Transmissions, Compliance, and Power Sources**
4. The Gearbox Bargain: Transmissions, Backlash, and the N-Squared Inertia Trap
5. Muscles That Can Feel: Quasi-Direct Drives and Series Elastic Actuators
6. Why Atlas Went Electric: Hydraulics, Pneumatics, and Artificial Muscles

**Part 3: Real-World Craft: Bones, Hands, and Moving Through the World**
7. Stiffness Beats Strength: Structures, Bearings, Cables, and Fatigue
8. Clever Fingers Without Heavy Wrists: Hands, Tendons, and Underactuation
9. Falling Forward on Purpose: Legged Locomotion, Impact Loads, and Battery Reality

**Part 4: Going Further & Synthesis: Safety, Scale, and the Body-AI Boundary**
10. Safe Enough to Bump Into: ISO 10218:2025, Impact Physics, and Real Risk Assessment
11. From Prototype to Ten Thousand Units: Design for Manufacturing and Fleet Cost
12. Where the Code Hits Steel: How Mechanics Constrains Learned Control and AI Policies

## Running the Companion Code

All chapter scripts, Wrong-Way failure demos, exercises, and `pytest` smoke tests are packaged in the companion zip:

```bash
unzip "muscles-of-steel-the-mechanical-design-of-modern-companion.zip"
cd "muscles-of-steel-the-mechanical-design-of-modern-companion"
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
ebook-convert "muscles-of-steel-the-mechanical-design-of-modern.epub" "muscles-of-steel-the-mechanical-design-of-modern-converted.pdf" --pdf-page-margin-left 54 --pdf-page-margin-right 54

# EPUB -> Kindle (AZW3 / MOBI)
ebook-convert "muscles-of-steel-the-mechanical-design-of-modern.epub" "muscles-of-steel-the-mechanical-design-of-modern.azw3"
ebook-convert "muscles-of-steel-the-mechanical-design-of-modern.epub" "muscles-of-steel-the-mechanical-design-of-modern.mobi"

# EPUB -> Microsoft Word (DOCX)
pandoc "muscles-of-steel-the-mechanical-design-of-modern.epub" -o "muscles-of-steel-the-mechanical-design-of-modern.docx"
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
