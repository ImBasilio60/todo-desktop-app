#!/usr/bin/env bash
set -euo pipefail

echo "=== Configuration de l'environnement de développement ==="

echo "[1/5] Création de l'environnement virtuel Python..."
cd "$(dirname "$0")/../backend"
python3 -m venv venv
source venv/bin/activate

echo "[2/5] Installation des dépendances Python..."
pip install -r requirements.txt

echo "[3/5] Exécution des migrations Django..."
python manage.py migrate

echo "[4/5] Installation des dépendances Node.js..."
cd ../frontend
npm install

echo "[5/5] Configuration terminée !"
echo ""
echo "Pour lancer l'application en développement :"
echo "  1. Terminal 1 : npm run dev:backend"
echo "  2. Terminal 2 : npm run dev:frontend"
echo "  3. Navigateur : http://localhost:5173"
