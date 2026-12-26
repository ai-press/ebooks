#!/usr/bin/env bash
# Portable format conversion script for "How Language Models Really Work" (GitHub-safe, zero hardcoded local paths).
# Usage:
#   ./convert.sh [all|pdf|print-pdf|epub|kindle-epub|web|release] [--pyodide]
#   ./convert.sh [epub-to-pdf|epub-to-azw3|epub-to-mobi|epub-to-docx]
# Optional environment overrides: EBOOK_PYTHON, BUILD_EBOOK_PY
set -euo pipefail

FORMAT="${1:-all}"
shift || true

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SLUG="how-language-models-really-work-build-a-tiny-gpt"
EPUB_FILE="${SCRIPT_DIR}/${SLUG}.epub"

case "$FORMAT" in
  epub-to-pdf)  exec ebook-convert "$EPUB_FILE" "${SCRIPT_DIR}/${SLUG}-converted.pdf" --pdf-page-margin-left 54 --pdf-page-margin-right 54 ;;
  epub-to-azw3) exec ebook-convert "$EPUB_FILE" "${SCRIPT_DIR}/${SLUG}.azw3" ;;
  epub-to-mobi) exec ebook-convert "$EPUB_FILE" "${SCRIPT_DIR}/${SLUG}.mobi" ;;
  epub-to-docx) exec pandoc "$EPUB_FILE" -o "${SCRIPT_DIR}/${SLUG}.docx" ;;
esac

BOOK_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
PY="${EBOOK_PYTHON:-$(command -v python3 || command -v python)}"
BUILDER="${BUILD_EBOOK_PY:-}"
if [ -z "$BUILDER" ] || [ ! -f "$BUILDER" ]; then
  echo "Set BUILD_EBOOK_PY to your build_ebook.py path for full source rebuilds, or use standalone epub-to-pdf/epub-to-azw3/epub-to-mobi/epub-to-docx targets." >&2
  exit 1
fi

case "$FORMAT" in
  pdf)         exec "$PY" "$BUILDER" "$BOOK_DIR" --formats pdf --edition screen --no-qa-pages "$@" ;;
  print-pdf)   exec "$PY" "$BUILDER" "$BOOK_DIR" --formats pdf --edition print --paper-stock cream --print-wrap --no-qa-pages "$@" ;;
  epub)        exec "$PY" "$BUILDER" "$BOOK_DIR" --formats epub "$@" ;;
  kindle-epub) exec "$PY" "$BUILDER" "$BOOK_DIR" --formats epub --kindle-safe "$@" ;;
  web)         exec "$PY" "$BUILDER" "$BOOK_DIR" --formats web "$@" ;;
  all)         exec "$PY" "$BUILDER" "$BOOK_DIR" --formats epub,pdf,web --no-qa-pages "$@" ;;
  release)     exec "$PY" "$BUILDER" "$BOOK_DIR" --release-only "$@" ;;
  *)
    echo "Unknown format: $FORMAT" >&2
    exit 2
    ;;
esac
