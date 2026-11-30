#!/usr/bin/env bash
# Génère public/CV_Ines_HOUNKPONOU.pdf à partir de la page /cv.
# Usage : lancer le site (npm run dev), puis `npm run cv:pdf` (URL par défaut : http://localhost:3000/cv).
set -euo pipefail
URL="${1:-http://localhost:3000/cv}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/CV_Ines_HOUNKPONOU.pdf"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$OUT" "$URL" 2>/dev/null
echo "CV généré : $OUT"
