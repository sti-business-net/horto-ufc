#!/bin/bash

# ==============================
# CONFIGURAÇÃO
# ==============================
REPO_URL="https://github.com/STI-FTZ/horto_ufc.git"
BRANCH="main"

# ==============================
# INICIALIZA GIT (SE PRECISAR)
# ==============================
if [ ! -d ".git" ]; then
  echo "📁 Inicializando repositório Git local..."
  git init
fi

# ==============================
# CONFIGURA REMOTE
# ==============================
if git remote | grep -q origin; then
  echo "🔗 Remote origin já existe"
else
  echo "🔗 Adicionando remote origin..."
  git remote add origin $REPO_URL
fi

# ==============================
# SINCRONIZA COM REPO REMOTO
# ==============================
echo "🔄 Sincronizando com repositório remoto..."
git fetch origin

if git branch --list | grep -q "$BRANCH"; then
  git checkout $BRANCH
else
  git checkout -b $BRANCH
fi

# ==============================
# STATUS
# ==============================
echo "📦 Status atual:"
git status

# ==============================
# ADD + COMMIT
# ==============================
git add .

if git diff --cached --quiet; then
  echo "ℹ️ Nenhuma alteração para commit"
else
  git commit -m "feat: sistema horto medicinal (backend, frontend, docker)"
fi

# ==============================
# PUSH
# ==============================
echo "🚀 Enviando para o GitHub..."
git push -u origin $BRANCH

echo "✅ Projeto enviado/atualizado no GitHub com sucesso!"
