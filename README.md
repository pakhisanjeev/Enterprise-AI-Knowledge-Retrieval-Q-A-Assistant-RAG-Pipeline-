# Enterprise AI Knowledge Retrieval Q&A Assistant (RAG Pipeline)

A production-ready Enterprise Retrieval-Augmented Generation (RAG) Pipeline built with **Node.js**, **Express.js**, **LangChain.js**, **Google Gemini API**, and **FAISS** vector database following Clean Architecture principles (Controller-Service-Repository pattern).

---

## 🚀 Features

- **Clean Architecture**: Decoupled Layers — Controllers, Services, Middlewares, Routes, and Validators.
- **LLM & Embeddings**: Powered by Google Gemini (`gemini-1.5-flash` / `gemini-2.0-flash` for QA and `text-embedding-004` for vector embeddings).
- **Vector Search & Persistence**: FAISS vector store with local disk persistence and Docker volume mounting support.
- **Strict Grounding Prompt**: Prevents hallucinations by strictly grounding answers in the retrieved context.
- **Response Streaming**: Real-time token streaming using Server-Sent Events (SSE).
- **Robust Validation**: Schema-based request payload validation powered by Zod.
- **Global Error Handling**: Custom `AppError` operational error class and centralized error handling middleware.
- **Containerized**: Production-grade Docker multi-stage configuration and Docker Compose setup.

---

## 📁 Project Structure

```text
├── docs/
│   └── sample_policy.txt           # Sample enterprise document for testing
├── src/
│   ├── config/
│   │   └── env.js                  # Environment variable validation with Zod
│   ├── controllers/
│   │   └── ragController.js        # Request/Response orchestration & SSE streaming
│   ├── middlewares/
│   │   ├── errorHandler.js         # Centralized error handler
│   │   └── validate.js             # Zod validation middleware wrapper
│   ├── routes/
│   │   └── ragRoutes.js            # Express API route declarations
│   ├── services/
│   │   ├── embeddingService.js     # Google Gemini Embeddings integration
│   │   ├── ragService.js           # LangChain RAG pipeline & LLM streaming
│   │   └── vectorStoreService.js   # Document chunking, indexing & similarity search
│   ├── utils/
│   │   └── AppError.js             # Operational error class
│   ├── validators/
│   │   └── ragValidator.js         # Zod schemas for Ingest & Query requests
│   ├── app.js                      # Express application setup
│   └── server.js                   # Server bootstrap & graceful shutdown
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
└── package.json
```

---

## 🛠️ Prerequisites & Setup

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Update `.env` with your Google Gemini API Key:
```env
PORT=3000
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 3. Run Locally
```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

### 4. Run with Docker Compose
```bash
docker-compose up --build
```

---

## 📡 API Endpoints

### 1. Ingest Document
- **Endpoint:** `POST /api/v1/rag/ingest`
- **Request Body:**
  ```json
  {
    "docId": "remote-work-policy-2026",
    "text": "ACME Corp supports hybrid remote work up to 3 days per week. Core hours are 10:00 AM to 3:00 PM local time. Monthly stipend is $50 for home office expenses."
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Document ingested and indexed successfully",
    "data": {
      "docId": "remote-work-policy-2026"
    }
  }
  ```

### 2. Query / Stream Answers
- **Endpoint:** `POST /api/v1/rag/query`
- **Request Body:**
  ```json
  {
    "question": "What is the monthly stipend for remote workers?"
  }
  ```
- **Response Format:** Server-Sent Events (SSE) `text/event-stream` chunks:
  ```text
  data: {"chunk":"The"}

  data: {"chunk":" monthly"}

  data: {"chunk":" stipend"}

  data: {"chunk":" is"}

  data: {"chunk":" $50."}

  data: [DONE]
  ```
