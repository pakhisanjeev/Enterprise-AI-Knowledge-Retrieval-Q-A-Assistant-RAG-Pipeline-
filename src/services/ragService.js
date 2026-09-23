import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { PromptTemplate } from '@langchain/core/prompts';
import { env } from '../config/env.js';
import { vectorStoreService } from './vectorStoreService.js';
import { StringOutputParser } from '@langchain/core/output_parsers';

class RAGService {
  constructor() {
    this.llm = new ChatGoogleGenerativeAI({
      modelName: 'gemini-1.5-flash',
      apiKey: env.GEMINI_API_KEY,
      streaming: true,
      maxOutputTokens: 2048,
    });
    
    const template = `Answer the question using ONLY the provided context. If the answer is not contained within the context, respond with 'I cannot find this information in the provided documentation.' Do not hallucinate.

Context:
{context}

Question: {question}

Answer:`;
    
    this.prompt = PromptTemplate.fromTemplate(template);
  }

  async *streamQuery(question) {
    // 1. Retrieve relevant documents
    const relevantDocs = await vectorStoreService.similaritySearch(question, 3);
    
    if (!relevantDocs || relevantDocs.length === 0) {
        yield "I cannot find this information in the provided documentation.";
        return;
    }

    const context = relevantDocs.map(doc => doc.pageContent).join('\n\n');

    // 2. Create the chain
    const chain = this.prompt.pipe(this.llm).pipe(new StringOutputParser());

    // 3. Stream the response
    const stream = await chain.stream({
      context,
      question
    });

    for await (const chunk of stream) {
      yield chunk;
    }
  }
}

export const ragService = new RAGService();
