import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { env } from '../config/env.js';

class EmbeddingService {
  constructor() {
    this.embeddings = new GoogleGenerativeAIEmbeddings({
      apiKey: env.GEMINI_API_KEY,
      modelName: 'text-embedding-004',
    });
  }

  getEmbeddings() {
    return this.embeddings;
  }
}

export const embeddingService = new EmbeddingService();
