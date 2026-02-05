# Imagem base
FROM node:20-alpine

# Diretório de trabalho dentro do container
WORKDIR /app

# Copia apenas os arquivos de dependência primeiro
# (melhora cache quando só o código muda)
COPY package.json package-lock.json ./

# Instala dependências
RUN npm install

# Copia TODO o conteúdo do backend para o container
# ⚠️ Isso inclui: server.js, db.js, routes/, middleware/
COPY . .

# Expõe a porta do backend
EXPOSE 3000

# Comando de inicialização
CMD ["node", "server.js"]
