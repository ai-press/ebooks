# How Language Models Really Work

<img src="./cover.png" alt="How Language Models Really Work cover" width="220" align="right" />

*Build a Tiny GPT from Scratch and Understand the Giants*

- **Author:** AI Press Editorial
- **Publisher:** AI Press
- **Language:** `en` | **Edition:** `screen` | **Packaged:** 2026-12-25 22:13 UTC
- **License:** See [`LICENSE`](./LICENSE) (book prose/diagrams: CC BY-NC-SA 4.0; companion code: MIT)

> **About This Book (AI Disclosure):** This book and its companion materials were created with AI assistance under automated verification pipelines and provided as-is without warranty. Benchmarks, hiring trends, and API details change rapidly—verify critical production or career decisions against official primary documentation.

## Included Ebooks & Artifacts

| File | Description | Size | SHA-256 (prefix) |
| :--- | :--- | ---: | :--- |
| [`how-language-models-really-work-build-a-tiny-gpt.pdf`](./how-language-models-really-work-build-a-tiny-gpt.pdf) | 6x9in Typst PDF ebook (PDF/UA-1) | 4.09 MB | `558198458dbc` |
| [`how-language-models-really-work-build-a-tiny-gpt.epub`](./how-language-models-really-work-build-a-tiny-gpt.epub) | EPUB3 ebook (WCAG 2.2 / A11y 1.1) | 400.3 KB | `a2c1c13dce0d` |
| [`how-language-models-really-work-build-a-tiny-gpt-companion.zip`](./how-language-models-really-work-build-a-tiny-gpt-companion.zip) | Runnable companion code archive | 386.1 KB | `64b521c39156` |
| [`cover.png`](./cover.png) | High-resolution book cover | 81.8 KB | `228906b8eb83` |
| [`web/index.html`](./web/index.html) | Responsive Web HTML reader (17 pages, GitHub Pages ready) | 2.07 MB | `f7870836f3e5` |

## Contents

**Part 1: Foundations: Turning Text into Learnable Numbers**
1. Prediction Games and Why Counting Hits a Wall
2. Tokens, Subwords, and Coordinates of Meaning
3. Slopes, Loss, and Learning by Hand

**Part 2: Core Mechanics: Building and Training a Tiny GPT in Pure NumPy**
4. Self-Attention as Soft Lookup
5. Inside the Transformer Block and Tracking Word Order
6. Training, Generalization, and the Truth About Sampling

**Part 3: Understanding the Giants: Scale, Truth, Efficiency, and Reasoning**
7. Scaling Laws, Hallucinations, and Context Memory
8. Making Giants Small and Fast: Quantization, LoRA, MoE, and SLM-First Routing
9. From Base Predictors to Thinking Models: Post-Training and Test-Time Compute

## Running the Companion Code

All chapter scripts, Wrong-Way failure demos, exercises, and `pytest` smoke tests are packaged in the companion zip:

```bash
unzip "how-language-models-really-work-build-a-tiny-gpt-companion.zip"
cd "how-language-models-really-work-build-a-tiny-gpt-companion"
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
ebook-convert "how-language-models-really-work-build-a-tiny-gpt.epub" "how-language-models-really-work-build-a-tiny-gpt-converted.pdf" --pdf-page-margin-left 54 --pdf-page-margin-right 54

# EPUB -> Kindle (AZW3 / MOBI)
ebook-convert "how-language-models-really-work-build-a-tiny-gpt.epub" "how-language-models-really-work-build-a-tiny-gpt.azw3"
ebook-convert "how-language-models-really-work-build-a-tiny-gpt.epub" "how-language-models-really-work-build-a-tiny-gpt.mobi"

# EPUB -> Microsoft Word (DOCX)
pandoc "how-language-models-really-work-build-a-tiny-gpt.epub" -o "how-language-models-really-work-build-a-tiny-gpt.docx"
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
