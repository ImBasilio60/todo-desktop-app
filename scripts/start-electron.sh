#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$SCRIPT_DIR/.."
ELECTRON_DIR="$SCRIPT_DIR/../electron"
FRONTEND_DIR="$SCRIPT_DIR/../frontend"

cd "$ROOT_DIR"

if [ ! -d "node_modules" ]; then
  echo "Dépendances non installées. Exécutez d'abord scripts/setup.sh"
  exit 1
fi

echo "Compilation du code TypeScript Electron..."
npx tsc -p "$ELECTRON_DIR/tsconfig.json"

echo "Démarrage d'Electron..."
cd "$FRONTEND_DIR"
npx vite build --outDir dist

cd "$SCRIPT_DIR/.."
exec npx electron ./dist-electron/main.js
