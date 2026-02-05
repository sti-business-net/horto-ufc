#!/bin/bash

# ==================================================
# CONFIGURAÇÃO (AJUSTE SE NECESSÁRIO)
# ==================================================
REPO_URL="https://github.com/sti-business-net/horto-ufc.git"
MAIN_BRANCH="main"
DEV_BRANCH="develop"

# ==================================================
# PARÂMETROS
# ==================================================
VERSION=$1
COMMIT_MSG=${2:-"chore: atualização do projeto"}
DATE=$(date +"%Y-%m-%d")

if [ -z "$VERSION" ]; then
  echo "❌ Uso correto:"
  echo "   ./versionar-projeto.sh v1.0.0 \"feat: paginação de plantas\""
  exit 1
fi

# ==================================================
# INICIALIZA GIT (SE NECESSÁRIO)
# ==================================================
if [ ! -d ".git" ]; then
  echo "📁 Inicializando repositório Git..."
  git init
fi

# ==================================================
# CONFIGURA REMOTE
# ==================================================
if git remote | grep -q origin; then
  echo "🔗 Remote origin já configurado"
else
  echo "🔗 Configurando remote origin..."
  git remote add origin $REPO_URL
fi

# ==================================================
# BUSCA ATUALIZAÇÕES
# ==================================================
echo "🔄 Buscando atualizações do GitHub..."
git fetch origin

# ==================================================
# GARANTE BRANCH DEVELOP
# ==================================================
if git show-ref --verify --quiet refs/heads/$DEV_BRANCH; then
  git checkout $DEV_BRANCH
else
  git checkout -b $DEV_BRANCH
fi

# Se existir branch remota
if git ls-remote --exit-code --heads origin $DEV_BRANCH >/dev/null 2>&1; then
  git pull origin $DEV_BRANCH --allow-unrelated-histories
fi

# ==================================================
# ADD + COMMIT
# ==================================================
git add .

if git diff --cached --quiet; then
  echo "ℹ️ Nenhuma alteração para commit"
else
  git commit -m "$COMMIT_MSG"
fi

# ==================================================
# PUSH DEVELOP
# ==================================================
echo "🚀 Enviando alterações para '$DEV_BRANCH'..."
git push -u origin $DEV_BRANCH

# ==================================================
# MERGE PARA MAIN
# ==================================================
git checkout $MAIN_BRANCH

if git ls-remote --exit-code --heads origin $MAIN_BRANCH >/dev/null 2>&1; then
  git pull origin $MAIN_BRANCH --allow-unrelated-histories
fi

git merge $DEV_BRANCH

# ==================================================
# CRIAR TAG (VERSÃO)
# ==================================================
git tag -a $VERSION -m "Release $VERSION - $DATE"

# ==================================================
# PUSH FINAL
# ==================================================
echo "🚀 Publicando versão $VERSION..."
git push origin $MAIN_BRANCH --tags

echo "✅ Projeto versionado com sucesso!"
echo "📦 Versão publicada: $VERSION"
