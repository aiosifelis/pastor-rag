# Pastor RAG System

A production-ready Retrieval-Augmented Generation (RAG) system built with TypeScript, LangChain, Qdrant, and Ollama.

It allows Pastors to upload their sermon documents and let their congregation ask questions.

## Architecture

```
User Query → Retriever → Context Builder → LLM → Response
                ↓
            Qdrant DB
                ↑
        Document Ingestion
```

## Features

-   📚 Document ingestion from multiple formats (TXT, MD, PDF)
-   🔍 Semantic search using Qdrant vector database
-   🤖 LLM-powered responses using Ollama (Llama 3)
-   🎯 Context-aware question answering
-   🚀 Express.js REST API
-   🐳 Docker support for Qdrant

## Prerequisites

-   Node.js 18+ and npm
-   Docker and Docker Compose
-   Ollama installed locally

## Installation

1. **Clone and install dependencies:**

    ```bash
    npm install
    ```

2. **Start Qdrant:**

    ```bash
    docker compose -f docker/qdrant.yml up -d
    ```

3. **Install Ollama models:**

    ```bash
    ollama pull llama3
    ollama pull nomic-embed-text
    ```

4. **Set up environment:**
    ```bash
    cp .env .env.local
    # Edit .env.local if needed
    ```

## Usage

### 1. Ingest Documents

Add your documents to `data/docs/` and run:

```bash
npm run ingest
```

### 2. Start the Server

```bash
npm run dev
```

The server will start on `http://localhost:3000`

### 3. Query the API

```bash
curl -X POST http://localhost:3000/api/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What is machine learning?"}'
```

## Project Structure

```
pastor-rag/
├── src/
│   ├── config/          # Configuration files
│   ├── ingestion/       # Document loading and processing
│   ├── vectorstore/     # Qdrant client setup
│   ├── llm/             # Ollama LLM configuration
│   ├── rag/             # RAG pipeline logic
│   ├── api/             # Express.js API
│   └── types/           # TypeScript type definitions
├── scripts/             # Utility scripts
├── data/docs/           # Source documents
└── docker/              # Docker configurations
```

## API Endpoints

-   `GET /` - API information
-   `GET /api/health` - Health check
-   `POST /api/ask` - Ask a question

## Development

Build the project:

```bash
npm run build
```

Start production server:

```bash
npm start
```

## Configuration

Edit `.env` to customize:

-   `QDRANT_URL` - Qdrant server URL (default: http://localhost:6333)
-   `OLLAMA_URL` - Ollama server URL (default: http://localhost:11434)
-   `COLLECTION_NAME` - Vector store collection name (default: documents)

## License

ISC
