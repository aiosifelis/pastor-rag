import dotenv from "dotenv";

dotenv.config();

export const config = {
    qdrantUrl: process.env.QDRANT_URL || "http://localhost:6333",
    ollamaUrl: process.env.OLLAMA_URL || "http://localhost:11434",
    collectionName: process.env.COLLECTION_NAME || "documents",
};
