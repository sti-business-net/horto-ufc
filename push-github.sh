#!/bin/bash

# =====================================
# CONFIGURAÇÃO (AJUSTE AQUI)
# =====================================
REPO_URL="https://github.com/STI-FTZ/horto_ufc.git"
BRANCH="main"
COMMIT_MSG=${1:-"chore: atualização do projeto horto medicinal"}

# =====================================
# INICIALIZA GIT (SE NECESSÁRIO)
# =====================================
if [ ! -d ".git" ]; then
  echo "📁 Inicializando repositório Git local..."
  git init
fi

# =====================================
# CONFIGURA REMOTE (SE NECESSÁRIO)
# =====================================
if git remote | grep -q origin; then
  echo "🔗 Remote origin já configurado"
else
  echo "🔗 Configurando remote origin..."
  git remote add origin $REPO_URL
fi

# =====================================
# SINCRONIZA COM O REMOTO
# =====================================
echo "🔄 Sincronizando com o repositório remoto..."
git fetch origin

if git show-ref --verify --quiet refs/heads/$BRANCH; then
  git checkout $BRANCH
else
  git checkout -b $BRANCH
fi

# Se o remoto já tiver commits (ex: README)
if git ls-remote --exit-code --heads origin $BRANCH >/dev/null 2>&1; then
  git pull origin $BRANCH --allow-unrelated-histories
fi

# =====================================
# STATUS
# =====================================
echo "📦 Status atual:"
git status

# =====================================
# ADD + COMMIT
# =====================================
git add .

if git diff --cached --quiet; then
  echo "ℹ️ Nenhuma alteração para commit"
else
  git commit -m "$COMMIT_MSG"
fi

# =====================================
# PUSH
# =====================================
echo "🚀 Enviando para o GitHub..."
git push -u origin $BRANCH

echo "✅ Projeto sincronizado com o GitHub com sucesso!"
