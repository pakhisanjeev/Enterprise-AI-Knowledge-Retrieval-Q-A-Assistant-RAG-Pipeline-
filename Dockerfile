FROM node:20-slim

WORKDIR /usr/src/app

# Install native dependencies for building faiss-node if needed (often needed for node-gyp)
# faiss-node prebuilt binaries might be available but better to have build tools just in case
RUN apt-get update && apt-get install -y python3 make g++ && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm install --omit=dev --legacy-peer-deps

COPY . .

# Create volume mount point for vector store
RUN mkdir -p /usr/src/app/vector_store && chown node:node /usr/src/app/vector_store

EXPOSE 3000

USER node

CMD ["npm", "start"]
