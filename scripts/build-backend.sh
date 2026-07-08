#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BACKEND_DIR="$SCRIPT_DIR/../backend"
DIST_DIR="$SCRIPT_DIR/../backend-dist"

echo "=== Préparation du bundle backend ==="

rm -rf "$DIST_DIR"
mkdir -p "$DIST_DIR"

echo "[1] Copie du code Django..."
cp -r "$BACKEND_DIR"/{manage.py,config,todos} "$DIST_DIR/"
rm -f "$DIST_DIR/db.sqlite3"

echo "[2] Copie de l'environnement Python..."
cp -r "$BACKEND_DIR/venv" "$DIST_DIR/venv"

echo "[3] Nettoyage du venv (caches, tests)..."
rm -rf "$DIST_DIR/venv/share"
rm -rf "$DIST_DIR/venv/lib/python3.14/site-packages/pip"
rm -rf "$DIST_DIR/venv/lib/python3.14/site-packages/setuptools"
rm -rf "$DIST_DIR/venv/lib/python3.14/site-packages/*/test"
rm -rf "$DIST_DIR/venv/lib/python3.14/site-packages/*/tests"
find "$DIST_DIR/venv" -name "__pycache__" -type d -exec rm -rf {} + 2>/dev/null || true
find "$DIST_DIR/venv" -name "*.pyc" -delete
find "$DIST_DIR/venv" -name "*.dist-info" -type d -exec rm -rf {} + 2>/dev/null || true

echo "Bundle backend prêt : $(du -sh "$DIST_DIR" | cut -f1)"
