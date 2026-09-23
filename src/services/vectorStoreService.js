import { FaissStore } from '@langchain/community/vectorstores/faiss';
import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';
import { Document } from '@langchain/core/documents';
import { embeddingService } from './embeddingService.js';
import path from 'path';
import fs from 'fs';

const VECTOR_STORE_DIR = path.resolve('./vector_store');

class VectorStoreService {
  constructor() {
    this.embeddings = embeddingService.getEmbeddings();
    this.vectorStore = null;
    this.ensureDirectoryExists();
  }

  ensureDirectoryExists() {
    if (!fs.existsSync(VECTOR_STORE_DIR)) {
      fs.mkdirSync(VECTOR_STORE_DIR, { recursive: true });
    }
  }

  async loadVectorStore() {
    if (this.vectorStore) return;
    
    // faiss-node creates a faiss.index file inside the directory
    const indexPath = path.join(VECTOR_STORE_DIR, 'faiss.index');
    if (fs.existsSync(indexPath)) {
      try {
        this.vectorStore = await FaissStore.load(VECTOR_STORE_DIR, this.embeddings);
        console.log('Vector store loaded successfully.');
      } catch (err) {
        console.error('Error loading vector store, initializing new one:', err);
        // Will initialize when documents are ingested
      }
    }
  }

  async ingestDocuments(text, docId) {
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 500,
      chunkOverlap: 50,
    });

    const docs = await splitter.splitDocuments([
      new Document({ pageContent: text, metadata: { docId } })
    ]);

    if (!this.vectorStore) {
      await this.loadVectorStore();
    }

    if (this.vectorStore) {
      await this.vectorStore.addDocuments(docs);
    } else {
      this.vectorStore = await FaissStore.fromDocuments(docs, this.embeddings);
    }

    await this.vectorStore.save(VECTOR_STORE_DIR);
  }

  async similaritySearch(query, k = 3) {
    if (!this.vectorStore) {
      await this.loadVectorStore();
    }

    if (!this.vectorStore) {
      return [];
    }

    return await this.vectorStore.similaritySearch(query, k);
  }

  getStore() {
    return this.vectorStore;
  }
}

export const vectorStoreService = new VectorStoreService();
