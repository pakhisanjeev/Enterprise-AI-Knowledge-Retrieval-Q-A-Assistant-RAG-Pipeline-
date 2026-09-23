import { vectorStoreService } from '../services/vectorStoreService.js';
import { ragService } from '../services/ragService.js';

export const ingestDocument = async (req, res, next) => {
  const { text, docId } = req.body;
  
  await vectorStoreService.ingestDocuments(text, docId);
  
  res.status(200).json({
    success: true,
    message: 'Document ingested and indexed successfully',
    data: { docId }
  });
};

export const queryDocument = async (req, res, next) => {
  const { question } = req.body;

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    const stream = ragService.streamQuery(question);
    
    for await (const chunk of stream) {
      res.write(`data: ${JSON.stringify({ chunk })}\n\n`);
    }
    
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error) {
    console.error('Streaming error:', error);
    res.write(`data: ${JSON.stringify({ error: 'Error processing streaming response' })}\n\n`);
    res.end();
  }
};
