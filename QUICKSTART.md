# Quick Start Guide

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Qdrant Vector Database

```bash
docker compose -f docker/qdrant.yml up -d
```

Verify Qdrant is running:

```bash
curl http://localhost:6333/collections
```

### 3. Install and Start Ollama

Download from: https://ollama.ai

Pull required models:

```bash
ollama pull llama3
ollama pull nomic-embed-text
```

Verify Ollama is running:

```bash
ollama list
```

### 4. Configure Environment

The `.env` file is already set up with defaults:

```
QDRANT_URL=http://localhost:6333
OLLAMA_URL=http://localhost:11434
COLLECTION_NAME=documents
```

### 5. Ingest Sample Documents

The project includes sample documents in `data/docs/`:

-   doc1.txt (Machine Learning basics)
-   doc2.txt (NLP information)
-   manual.md (RAG system guide)

Run ingestion:

```bash
npm run ingest
```

Expected output:

```
==============================
Starting Document Ingestion
==============================

Collection 'documents' created successfully
Loaded 3 documents from ./data/docs
Split into X chunks
Creating embeddings and storing in Qdrant...
Ingestion completed successfully!

==============================
Ingestion Complete!
==============================
```

### 6. Start the Server

```bash
npm run dev
```

You should see:

```
RAG server running on port 3000
Health check: http://localhost:3000/api/health
Ask endpoint: http://localhost:3000/api/ask
```

### 7. Test the API

**Health Check:**

```bash
curl http://localhost:3000/api/health
```

**Ask a Question:**

```bash
curl -X POST http://localhost:3000/api/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What is machine learning?"}'
```

**More Example Questions:**

```bash
# About NLP
curl -X POST http://localhost:3000/api/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What are common NLP tasks?"}'

# About RAG
curl -X POST http://localhost:3000/api/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "How does RAG work?"}'

# About embeddings
curl -X POST http://localhost:3000/api/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What embedding model is used in this RAG system?"}'
```

## Adding Your Own Documents

1. Add documents to `data/docs/` (supports .txt, .md, .pdf)
2. Run ingestion: `npm run ingest`
3. Query your documents via the API

## Troubleshooting

### Qdrant Connection Issues

```bash
# Check if Qdrant is running
docker ps | grep qdrant

# View Qdrant logs
docker compose -f docker/qdrant.yml logs
```

# Run docker

```bash
docker compose -f docker/qdrant.yml up -d
```

### Ollama Issues

```bash
# Check Ollama service
ollama list

# Test Ollama directly
ollama run llama3 "Hello"
```

### Port Already in Use

```bash
# Change port in .env or package.json
PORT=3001 npm run dev
```

## Production Build

```bash
npm run build
npm start
```

## Next Steps

-   Add more documents to `data/docs/`
-   Customize the prompt in `src/rag/prompt.ts`
-   Adjust chunk size in `src/ingestion/splitDocuments.ts`
-   Change LLM model in `src/llm/ollama.ts`
-   Modify retrieval parameters (k value) in `src/rag/retriever.ts`
