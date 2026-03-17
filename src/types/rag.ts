import { Document } from "@langchain/core/documents";

export interface RAGConfig {
    qdrantUrl: string;
    ollamaUrl: string;
    collectionName: string;
}

export interface QueryResult {
    question: string;
    answer: string;
    timestamp: string;
}

export interface DocumentChunk extends Document {
    pageContent: string;
    metadata: {
        source: string;
        [key: string]: any;
    };
}

export interface IngestionOptions {
    dataPath: string;
    chunkSize?: number;
    chunkOverlap?: number;
}
