#!/bin/bash

echo "🔍 Testando upload..."

echo "dummy" > tests/teste.jpg

curl -s -X POST http://localhost:3000/api/upload \
  -F "planta_id=1" \
  -F "fotos=@tests/teste.jpg" | grep ok >/dev/null

if [ $? -ne 0 ]; then
  echo "❌ Upload falhou"
  exit 1
fi

echo "✅ Upload OK"
