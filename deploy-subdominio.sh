#!/bin/bash
set -e

SUBDOMAIN="horto.i3.sti-business.net"
EMAIL="admin@sti-business.net"

echo "🚀 DEPLOY EM SUBDOMÍNIO: $SUBDOMAIN"

echo "🛑 Parando containers antigos..."
docker compose down

echo "🏗️ Build completo (produção)..."
docker compose build --no-cache

echo "🌐 Subindo containers..."
docker compose up -d

echo "🔐 (Opcional) Configure HTTPS com proxy reverso (Nginx/Traefik)"
echo "👉 Aponte $SUBDOMAIN para o IP do servidor"

echo "✅ Deploy finalizado"
