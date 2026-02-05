#!/bin/bash

echo "🔍 Testando frontend..."

STATUS=$(curl -s -I http://localhost:5173 | head -n 1)

echo "$STATUS" | grep 200 >/dev/null

if [ $? -ne 0 ]; then
  echo "❌ Frontend não respondeu"
  exit 1
fi

echo "✅ Frontend OK"
