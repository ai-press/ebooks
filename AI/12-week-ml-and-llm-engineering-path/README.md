# The 12-Week ML and LLM Engineering Path

<img src="./cover.png" alt="The 12-Week ML and LLM Engineering Path cover" width="220" align="right" />

*Working Foundations in Classical ML, Deep Learning, and Production Language Models*

- **Author:** AI Press Editorial
- **Publisher:** AI Press
- **Language:** `en` | **Edition:** `screen` | **Packaged:** 2026-12-20 20:18 UTC
- **License:** See [`LICENSE`](./LICENSE) (book prose/diagrams: CC BY-NC-SA 4.0; companion code: MIT)

> **About This Book (AI Disclosure):** This book and its companion materials were created with AI assistance under automated verification pipelines and provided as-is without warranty. Benchmarks, hiring trends, and API details change rapidly—verify critical production or career decisions against official primary documentation.

## Included Ebooks & Artifacts

| File | Description | Size | SHA-256 (prefix) |
| :--- | :--- | ---: | :--- |
| [`12-week-ml-and-llm-engineering-path.pdf`](./12-week-ml-and-llm-engineering-path.pdf) | 6x9in Typst PDF ebook (PDF/UA-1) | 5.89 MB | `d56eeeb3be89` |
| [`12-week-ml-and-llm-engineering-path.epub`](./12-week-ml-and-llm-engineering-path.epub) | EPUB3 ebook (WCAG 2.2 / A11y 1.1) | 485.6 KB | `7398201ef322` |
| [`12-week-ml-and-llm-engineering-path-companion.zip`](./12-week-ml-and-llm-engineering-path-companion.zip) | Runnable companion code archive | 387.0 KB | `fbd79c26573a` |
| [`cover.png`](./cover.png) | High-resolution book cover | 83.0 KB | `1588a679a3f1` |
| [`web/index.html`](./web/index.html) | Responsive Web HTML reader (20 pages, GitHub Pages ready) | 2.40 MB | `b94756dc9c97` |

## Contents

**Part 1: Classical ML Foundations and Evaluation Discipline (Weeks 1-3)**
1. Week 1: Stop Trusting Your Accuracy Score — Splits, Leakage, and Pipelines
2. Week 2: Baselines That Earn Their Keep — Linear Models, Loss, and Regularization
3. Week 3: Trees, Ensembles, and Slice-Based Error Analysis

**Part 2: Deep Learning and PyTorch Engineering (Weeks 4-6)**
4. Week 4: Tensors, Autograd, and Backpropagation From Scratch
5. Week 5: Debugging Silent Neural Network Failures in PyTorch
6. Week 6: Modern PyTorch Architectures — Residuals, Mixed Precision, and Compilation

**Part 3: Transformers, Post-Training, RAG, and Tool-Using LLMs (Weeks 7-9)**
7. Week 7: Transformers From Scratch — Tokenization, Causal Attention, and Hardware Reality
8. Week 8: Post-Training and Fine-Tuning — Adapting Models With LoRA and Verifiable Rewards
9. Week 9: Retrieval-Augmented Generation, Context Rot, and Tool-Using Agents

**Part 4: Production ML and LLM Systems, Evaluation, and Career Readiness (Weeks 10-12)**
10. Week 10: Serving Language Models at Scale — Key-Value Cache Math, Quantization, and Throughput
11. Week 11: Evaluating, Securing, and Monitoring Production AI Systems
12. Week 12: Capstone Deployment, Portfolio Proof, and ML System Design Interviews

## Running the Companion Code

All chapter scripts, Wrong-Way failure demos, exercises, and `pytest` smoke tests are packaged in the companion zip:

```bash
unzip "12-week-ml-and-llm-engineering-path-companion.zip"
cd "12-week-ml-and-llm-engineering-path-companion"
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
ebook-convert "12-week-ml-and-llm-engineering-path.epub" "12-week-ml-and-llm-engineering-path-converted.pdf" --pdf-page-margin-left 54 --pdf-page-margin-right 54

# EPUB -> Kindle (AZW3 / MOBI)
ebook-convert "12-week-ml-and-llm-engineering-path.epub" "12-week-ml-and-llm-engineering-path.azw3"
ebook-convert "12-week-ml-and-llm-engineering-path.epub" "12-week-ml-and-llm-engineering-path.mobi"

# EPUB -> Microsoft Word (DOCX)
pandoc "12-week-ml-and-llm-engineering-path.epub" -o "12-week-ml-and-llm-engineering-path.docx"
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
