#!/usr/bin/env sh
# IntelLearn — régénère les versions minifiées des scripts servis par index.html.
# Les fichiers source (*.js) restent la référence : modifie-les puis relance ce script.
set -e
cd "$(dirname "$0")"

if ! command -v terser >/dev/null 2>&1; then
  echo "terser est requis : npm install -g terser"
  exit 1
fi

for f in *.js; do
  case "$f" in
    *.min.js|service-worker.js) continue ;;
  esac
  terser "$f" -c -m -o "${f%.js}.min.js"
done

echo "Versions minifiées générées."
