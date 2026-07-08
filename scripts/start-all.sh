#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "=== Démarrage complet de l'application ==="

cleanup() {
  echo ""
  echo "Arrêt des services..."
  kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
  wait $BACKEND_PID $FRONTEND_PID 2>/dev/null
  echo "Application arrêtée."
}

trap cleanup EXIT INT TERM

echo "[1] Démarrage du backend Django..."
"$SCRIPT_DIR/start-backend.sh" &
BACKEND_PID=$!

echo "[2] Démarrage du frontend React..."
"$SCRIPT_DIR/start-frontend.sh" &
FRONTEND_PID=$!

echo ""
echo "Backend  : http://localhost:8000"
echo "Frontend : http://localhost:5173"
echo ""
echo "Appuyez sur Ctrl+C pour arrêter tous les services."

wait
