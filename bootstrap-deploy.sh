#!/bin/bash

set -e

APP_NAME="app-horto"
APP_DIR="/var/www/$APP_NAME"
GIT_REPO="https://github.com/sti-business-net/horto-ufc.git"
BRANCH="main"

echo "🚀 Bootstrap de Deploy iniciado..."

# -----------------------------
# 1️⃣ Atualizar sistema
# -----------------------------
echo "🔄 Atualizando sistema..."
sudo apt update && sudo apt upgrade -y

# -----------------------------
# 2️⃣ Instalar dependências básicas
# -----------------------------
echo "📦 Instalando dependências..."
sudo apt install -y \
  ca-certificates \
  curl \
  gnupg \
  lsb-release \
  git \
  nginx

# -----------------------------
# 3️⃣ Instalar Docker
# -----------------------------
if ! command -v docker &> /dev/null; then
  echo "🐳 Instalando Docker..."
  curl -fsSL https://get.docker.com | sudo bash
  sudo usermod -aG docker $USER
fi

# -----------------------------
# 4️⃣ Instalar Docker Compose
# -----------------------------
if ! command -v docker-compose &> /dev/null; then
  echo "📦 Instalando Docker Compose..."
  sudo apt install -y docker-compose-plugin
fi

# -----------------------------
# 5️⃣ Criar estrutura de diretórios
# -----------------------------
echo "📁 Criando estrutura de diretórios..."

sudo mkdir -p $APP_DIR/{backend,frontend,database,scripts,logs,nginx,backups}

sudo mkdir -p $APP_DIR/backend/{app,alembic,tests}
sudo mkdir -p $APP_DIR/frontend/{public,src}
sudo mkdir -p $APP_DIR/database/{init,data}

sudo chown -R $USER:$USER /var/www

# -----------------------------
# 6️⃣ Clonar repositório (se não existir)
# -----------------------------
if [ ! -d "$APP_DIR/.git" ]; then
  echo "📥 Clonando repositório..."
  git clone -b $BRANCH $GIT_REPO $APP_DIR
else
  echo "📦 Repositório já existe, pulando clone"
fi

# -----------------------------
# 7️⃣ Criar arquivos base (se não existirem)
# -----------------------------
echo "📝 Criando arquivos base..."

touch $APP_DIR/.env
touch $APP_DIR/backend/.env
touch $APP_DIR/frontend/.env
touch $APP_DIR/docker-compose.prod.yml
touch $APP_DIR/scripts/deploy.sh
touch $APP_DIR/scripts/reset.sh
touch $APP_DIR/scripts/backup-db.sh

chmod +x $APP_DIR/scripts/*.sh

# -----------------------------
# 8️⃣ Criar deploy.sh
# -----------------------------
cat << 'EOF' > $APP_DIR/scripts/deploy.sh
#!/bin/bash
set -e

echo "🚀 Deploy iniciado..."

docker compose -f docker-compose.prod.yml down
docker system prune -af
docker compose -f docker-compose.prod.yml build
docker compose -f docker-compose.prod.yml up -d

echo "✅ Deploy finalizado!"
EOF

# -----------------------------
# 9️⃣ Criar reset.sh
# -----------------------------
cat << 'EOF' > $APP_DIR/scripts/reset.sh
#!/bin/bash
echo "⚠️ Reset total do ambiente"
docker compose -f docker-compose.prod.yml down -v
docker system prune -af --volumes
echo "✅ Ambiente limpo"
EOF

# -----------------------------
# 🔟 Criar backup-db.sh
# -----------------------------
cat << 'EOF' > $APP_DIR/scripts/backup-db.sh
#!/bin/bash

DATA=$(date +"%Y-%m-%d_%H-%M")
BACKUP_DIR="/var/www/app-horto/backups"

mkdir -p $BACKUP_DIR

docker exec app-horto-db \
pg_dump -U postgres app_horto \
> $BACKUP_DIR/backup_$DATA.sql

echo "💾 Backup criado em $BACKUP_DIR"
EOF

# -----------------------------
# 1️⃣1️⃣ Finalização
# -----------------------------
echo "🎉 Bootstrap concluído com sucesso!"
echo "➡️ Faça logout/login para aplicar permissões do Docker"
echo "➡️ Depois execute: cd $APP_DIR && ./scripts/deploy.sh"
