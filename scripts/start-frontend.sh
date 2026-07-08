#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
FRONTEND_DIR="$SCRIPT_DIR/../frontend"

cd "$FRONTEND_DIR"

if [ ! -d "node_modules" ]; then
  echo "Dépendances non installées. Exécutez d'abord scripts/setup.sh"
  exit 1
fi

echo "Démarrage du serveur de développement Vite..."
exec npx vite --host
