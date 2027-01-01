# Paycheck to Portfolio

<img src="./cover.png" alt="Paycheck to Portfolio cover" width="220" align="right" />

*Practical Investing, Taxes, and Workplace Benefits for New U.S. College Graduates*

- **Author:** AI Press Editorial
- **Publisher:** AI Press
- **Language:** `en` | **Edition:** `screen` | **Packaged:** 2027-01-01 17:46 UTC
- **License:** See [`LICENSE`](./LICENSE) (book prose/diagrams: CC BY-NC-SA 4.0; companion code: MIT)

> **About This Book (AI Disclosure):** This book and its companion materials were created with AI assistance under automated verification pipelines and provided as-is without warranty. Benchmarks, hiring trends, and API details change rapidly—verify critical production or career decisions against official primary documentation.

## Included Ebooks & Artifacts

| File | Description | Size | SHA-256 (prefix) |
| :--- | :--- | ---: | :--- |
| [`practical-beginner-investing-for-new-us-grads.pdf`](./practical-beginner-investing-for-new-us-grads.pdf) | 6x9in Typst PDF ebook (PDF/UA-1) | 5.05 MB | `621d1fca40e7` |
| [`practical-beginner-investing-for-new-us-grads.epub`](./practical-beginner-investing-for-new-us-grads.epub) | EPUB3 ebook (WCAG 2.2 / A11y 1.1) | 567.4 KB | `d7f67e5be0be` |
| [`practical-beginner-investing-for-new-us-grads-companion.zip`](./practical-beginner-investing-for-new-us-grads-companion.zip) | Runnable companion code archive | 301.9 KB | `822add2d41fe` |
| [`cover.png`](./cover.png) | High-resolution book cover | 75.6 KB | `d3a521498e1d` |
| [`web/index.html`](./web/index.html) | Responsive Web HTML reader (23 pages, GitHub Pages ready) | 2.71 MB | `862b54ceb243` |

## Contents

**Part 1: Paycheck Plumbing, Safety Nets, and Debt Math**
1. Reading Your First Pay Stub and Automating Cash Flow
2. Building an Emergency Fund That Protects Your Investments
3. Student Loans, High-Interest Debt, and the Investing Trade-Off
4. How Investing Actually Works: Compounding, Inflation, and Risk

**Part 2: What You Own and How Long-Term Investing Works**
5. Stocks, Bonds, and Fixed Income in Plain English
6. Index Funds, Exchange-Traded Funds, Target-Date Funds, and the Silent Math of Fees
7. Buy-and-Hold Strategy, Dollar-Cost Averaging, and Surviving Market Drops
8. U.S. Investment Taxes, Workplace Retirement Plans, and Account Order of Operations

**Part 3: Healthcare Tax Wrappers, Education Accounts, and Advanced Roth Engineering**
9. The Health Savings Account (HSA): Triple Tax Advantage and Long-Term Strategy
10. Flexible Spending Accounts (FSAs) and Open-Enrollment Decision Math
11. 529 Plans, Tax Credits, and Coordinating Benefits as Your Income Evolves
12. Advanced Roth Engineering: Backdoor Roth IRA and Mega Backdoor Roth

**Part 4: Running the Plan, Retirement Math, and Defending Your Wealth**
13. Asset Allocation, Tax Location, and Rebalancing Without Guessing
14. Retirement Planning Math, Social Security, and Pitfall Defense
15. Capstone: Writing Your One-Page Investing Plan and Running It for Life

## Running the Companion Code

All chapter scripts, Wrong-Way failure demos, exercises, and `pytest` smoke tests are packaged in the companion zip:

```bash
unzip "practical-beginner-investing-for-new-us-grads-companion.zip"
cd "practical-beginner-investing-for-new-us-grads-companion"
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
ebook-convert "practical-beginner-investing-for-new-us-grads.epub" "practical-beginner-investing-for-new-us-grads-converted.pdf" --pdf-page-margin-left 54 --pdf-page-margin-right 54

# EPUB -> Kindle (AZW3 / MOBI)
ebook-convert "practical-beginner-investing-for-new-us-grads.epub" "practical-beginner-investing-for-new-us-grads.azw3"
ebook-convert "practical-beginner-investing-for-new-us-grads.epub" "practical-beginner-investing-for-new-us-grads.mobi"

# EPUB -> Microsoft Word (DOCX)
pandoc "practical-beginner-investing-for-new-us-grads.epub" -o "practical-beginner-investing-for-new-us-grads.docx"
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
