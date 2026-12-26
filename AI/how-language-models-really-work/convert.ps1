# Portable format conversion script for "How Language Models Really Work" (GitHub-safe, zero hardcoded local paths).
# Supports two modes:
#   1. Full manuscript rebuild (requires ebook-generator plugin & Python venv):
#      .\convert.ps1 pdf | print-pdf | epub | kindle-epub | web | all | release
#   2. Standalone EPUB conversion (works directly inside release/ with Calibre or Pandoc):
#      .\convert.ps1 epub-to-pdf | epub-to-azw3 | epub-to-mobi | epub-to-docx
# Optional environment overrides: $env:EBOOK_PYTHON, $env:BUILD_EBOOK_PY
param(
    [ValidateSet("all", "pdf", "print-pdf", "epub", "kindle-epub", "web", "release", "epub-to-pdf", "epub-to-azw3", "epub-to-mobi", "epub-to-docx")]
    [string]$Format = "all",
    [ValidateSet("white", "cream", "color")]
    [string]$PaperStock = "cream",
    [switch]$Pyodide
)

$ErrorActionPreference = "Stop"
$ReleaseDir = $PSScriptRoot
$Slug = "how-language-models-really-work-build-a-tiny-gpt"
$EpubFile = Join-Path $ReleaseDir "$Slug.epub"

if ($Format -like "epub-to-*") {
    if (-not (Test-Path $EpubFile)) {
        throw "Missing $EpubFile in release folder."
    }
    switch ($Format) {
        "epub-to-pdf"  { & ebook-convert $EpubFile (Join-Path $ReleaseDir "$Slug-converted.pdf") --pdf-page-margin-left 54 --pdf-page-margin-right 54; exit $LASTEXITCODE }
        "epub-to-azw3" { & ebook-convert $EpubFile (Join-Path $ReleaseDir "$Slug.azw3"); exit $LASTEXITCODE }
        "epub-to-mobi" { & ebook-convert $EpubFile (Join-Path $ReleaseDir "$Slug.mobi"); exit $LASTEXITCODE }
        "epub-to-docx" { & pandoc $EpubFile -o (Join-Path $ReleaseDir "$Slug.docx"); exit $LASTEXITCODE }
    }
}

$BookDir = (Resolve-Path (Join-Path $ReleaseDir "..")).Path
$Builder = $env:BUILD_EBOOK_PY
if (-not $Builder -or -not (Test-Path $Builder)) {
    throw "Set `$env:BUILD_EBOOK_PY to your build_ebook.py path for full source rebuilds, or use standalone epub-to-pdf/epub-to-azw3/epub-to-mobi/epub-to-docx targets."
}
$Py = if ($env:EBOOK_PYTHON) { $env:EBOOK_PYTHON } else { "python" }

$CliArgs = @($Builder, $BookDir)
switch ($Format) {
    "pdf"         { $CliArgs += @("--formats", "pdf", "--edition", "screen", "--no-qa-pages") }
    "print-pdf"   { $CliArgs += @("--formats", "pdf", "--edition", "print", "--paper-stock", $PaperStock, "--print-wrap", "--no-qa-pages") }
    "epub"        { $CliArgs += @("--formats", "epub") }
    "kindle-epub" { $CliArgs += @("--formats", "epub", "--kindle-safe") }
    "web"         { $CliArgs += @("--formats", "web"); if ($Pyodide) { $CliArgs += "--pyodide" } }
    "all"         { $CliArgs += @("--formats", "epub,pdf,web", "--no-qa-pages"); if ($Pyodide) { $CliArgs += "--pyodide" } }
    "release"     { $CliArgs += @("--release-only") }
}

& $Py @CliArgs
exit $LASTEXITCODE
