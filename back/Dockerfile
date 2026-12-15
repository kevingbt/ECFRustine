FROM node:24-alpine 
#choix de l'image
WORKDIR /app
#sélection du répertoire de travail
COPY package*.json ./
RUN npm ci
#installation des dépendances
COPY . .
CMD ["npx", "tsx", "src/server.ts"]