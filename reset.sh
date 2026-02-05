#!/bin/bash

echo "🧹 PARANDO CONTAINERS..."
docker compose down -v

echo "🔥 LIMPANDO CACHE DOCKER..."
docker system prune -af

echo "🗑️ LIMPANDO FRONTEND (VITE)..."
if [ -d "frontend" ]; then
  cd frontend || exit 1
  rm -rf node_modules dist .vite
  npm install
  cd ..
fi

echo "🏗️ REBUILD COMPLETO (SEM CACHE)..."
docker compose build --no-cache

echo "🚀 SUBINDO PROJETO..."
docker compose up

echo "✅ RESET COMPLETO FINALIZADO"
