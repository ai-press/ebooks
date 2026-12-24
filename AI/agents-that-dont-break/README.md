# Agents That Don't Break

<img src="./cover.png" alt="Agents That Don&#x27;t Break cover" width="220" align="right" />

*Building Reliable AI Agents from First Principles*

- **Author:** AI Press Editorial
- **Publisher:** AI Press
- **Language:** `en` | **Edition:** `screen` | **Packaged:** 2026-12-24 16:49 UTC
- **License:** See [`LICENSE`](./LICENSE) (book prose/diagrams: CC BY-NC-SA 4.0; companion code: MIT)

> **About This Book (AI Disclosure):** This book and its companion materials were created with AI assistance under automated verification pipelines and provided as-is without warranty. Benchmarks, hiring trends, and API details change rapidly—verify critical production or career decisions against official primary documentation.

## Included Ebooks & Artifacts

| File | Description | Size | SHA-256 (prefix) |
| :--- | :--- | ---: | :--- |
| [`agents-that-don-t-break-building-reliable-ai.pdf`](./agents-that-don-t-break-building-reliable-ai.pdf) | 6x9in Typst PDF ebook (PDF/UA-1) | 4.48 MB | `e72956ce813c` |
| [`agents-that-don-t-break-building-reliable-ai.epub`](./agents-that-don-t-break-building-reliable-ai.epub) | EPUB3 ebook (WCAG 2.2 / A11y 1.1) | 368.4 KB | `08ab47c10bd0` |
| [`agents-that-don-t-break-building-reliable-ai-companion.zip`](./agents-that-don-t-break-building-reliable-ai-companion.zip) | Runnable companion code archive | 279.3 KB | `a6e7228eda13` |
| [`cover.png`](./cover.png) | High-resolution book cover | 62.7 KB | `a481aee6ce02` |
| [`web/index.html`](./web/index.html) | Responsive Web HTML reader (17 pages, GitHub Pages ready) | 1.87 MB | `c0d6d4b8f325` |

## Contents

**Part 1: Foundations: Restraint, Bounded Loops, and Tool Contracts**
1. Climb the Autonomy Ladder Last
2. The Bounded Agent Loop and Strict Schemas
3. Tool Design as API Engineering and MCP

**Part 2: Core Mechanics: Memory Hygiene, Threat Defense, and Bounded Control**
4. Memory Hygiene and Beating Context Rot
5. Failure Modes, Prompt Injection, and the Lethal Trifecta
6. Risk-Sized Guardrails, Budgets, and Model Routing

**Part 3: Real-World Craft: Observability, Multi-Agent Restraint, and Production Shipping**
7. Observability, OpenTelemetry Spans, and Deterministic Replay
8. Multi-Agent Patterns and When They Hurt More Than Help
9. Shipping Safely: Staged Rollout, Kill Switches, and Audit Trails

## Running the Companion Code

All chapter scripts, Wrong-Way failure demos, exercises, and `pytest` smoke tests are packaged in the companion zip:

```bash
unzip "agents-that-don-t-break-building-reliable-ai-companion.zip"
cd "agents-that-don-t-break-building-reliable-ai-companion"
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
ebook-convert "agents-that-don-t-break-building-reliable-ai.epub" "agents-that-don-t-break-building-reliable-ai-converted.pdf" --pdf-page-margin-left 54 --pdf-page-margin-right 54

# EPUB -> Kindle (AZW3 / MOBI)
ebook-convert "agents-that-don-t-break-building-reliable-ai.epub" "agents-that-don-t-break-building-reliable-ai.azw3"
ebook-convert "agents-that-don-t-break-building-reliable-ai.epub" "agents-that-don-t-break-building-reliable-ai.mobi"

# EPUB -> Microsoft Word (DOCX)
pandoc "agents-that-don-t-break-building-reliable-ai.epub" -o "agents-that-don-t-break-building-reliable-ai.docx"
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
