#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BACKEND_DIR="$SCRIPT_DIR/../backend"

cd "$BACKEND_DIR"

if [ ! -d "venv" ]; then
  echo "Environnement virtuel non trouvé. Exécutez d'abord scripts/setup.sh"
  exit 1
fi

source venv/bin/activate

echo "Démarrage du serveur Django sur le port ${DJANGO_PORT:-8000}..."
exec python manage.py runserver "${DJANGO_PORT:-8000}"
