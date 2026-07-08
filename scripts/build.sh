#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "=== Build de l'application ==="

echo "[1/4] Installation des dépendances Python..."
cd "$SCRIPT_DIR/../backend"
if [ ! -d "venv" ]; then
  python3 -m venv venv
fi
source venv/bin/activate
pip install -r requirements.txt

echo "[2/4] Migration de la base de données..."
python manage.py migrate
python manage.py collectstatic --noinput

echo "[3/4] Build du frontend React..."
cd "$SCRIPT_DIR/../frontend"
npm install
npm run build

echo "[4/4] Compilation Electron..."
cd "$SCRIPT_DIR/../electron"
npm install
npx tsc

echo ""
echo "Build terminé !"
echo "Les fichiers de production sont dans :"
echo "  - frontend/dist/"
echo "  - dist-electron/"
echo ""
echo "Pour empaqueter l'application Electron :"
echo "  npx electron-builder"
