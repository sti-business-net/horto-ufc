#!/bin/bash
set -e

echo "🚀 INICIANDO TESTES AUTOMATIZADOS"

./tests/test-backend.sh
docker exec horto_backend node /app/tests/test-database.js
./tests/test-upload.sh
./tests/test-frontend.sh

echo "✅ TODOS OS TESTES PASSARAM COM SUCESSO"
