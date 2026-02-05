#!/bin/bash

echo "🔍 Testando backend..."

# Health check
curl -s http://localhost:3000/health | grep ok >/dev/null || {
  echo "❌ Health check falhou"
  exit 1
}

# Insert planta
RESP=$(curl -s -X POST http://localhost:3000/api/plantas \
  -H "Content-Type: application/json" \
  -d '{
    "nome_popular": "Teste Auto",
    "nome_cientifico": "Planta Auto",
    "uso_medicinal": "Automação"
  }')

PLANTA_ID=$(echo "$RESP" | grep -o '"id":[[:space:]]*[0-9]*' | grep -o '[0-9]*')

if [ -z "$PLANTA_ID" ]; then
  echo "❌ Falha ao inserir planta"
  echo "Resposta da API:"
  echo "$RESP"
  exit 1
fi

echo "✅ Backend OK (planta id $PLANTA_ID)"
