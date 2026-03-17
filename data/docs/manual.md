# RAG System Manual

## Overview

Retrieval-Augmented Generation (RAG) is an AI framework that combines information retrieval with text generation to produce more accurate and contextually relevant responses.

## How RAG Works

1. **Document Ingestion**: Documents are loaded and split into smaller chunks
2. **Embedding**: Text chunks are converted into vector embeddings
3. **Storage**: Embeddings are stored in a vector database
4. **Retrieval**: When a query is received, relevant documents are retrieved
5. **Generation**: Retrieved context is used to generate accurate responses

## Benefits

-   Reduces hallucinations in AI responses
-   Provides up-to-date information
-   Enables verifiable answers with sources
-   Cost-effective compared to fine-tuning

## Components

-   **Vector Store**: Qdrant for efficient similarity search
-   **Embeddings**: Ollama with nomic-embed-text model
-   **LLM**: Llama 3 for text generation
-   **Framework**: LangChain for orchestration
