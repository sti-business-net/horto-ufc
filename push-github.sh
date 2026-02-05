#!/bin/bash

# ==============================
# CONFIGURAÇÃO
# ==============================
REPO_URL="https://github.com/STI-FTZ/horto_sti_app_2026.git"
BRANCH="main"

# ==============================
# VERIFICAÇÕES
# ==============================
if [ ! -d ".git" ]; then
  echo "📁 Inicializando repositório Git..."
  git init
fi

# ==============================
# ADICIONA REMOTE
# ==============================
if ! git remote | grep -q origin; then
  echo "🔗 Adicionando remote origin..."
  git remote add origin $REPO_URL
fi

# ==============================
# STATUS
# ==============================
echo "📦 Status atual:"
git status

# ==============================
# ADD + COMMIT
# ==============================
echo "➕ Adicionando arquivos..."
git add .

echo "📝 Commitando..."
git commit -m "feat: sistema horto medicinal com backend, frontend e docker"

# ==============================
# PUSH
# ==============================
echo "🚀 Enviando para o GitHub..."
git branch -M $BRANCH
git push -u origin $BRANCH

echo "✅ Projeto enviado para o GitHub com sucesso!"
