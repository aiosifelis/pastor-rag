import dotenv from "dotenv";

dotenv.config();

export const config = {
    qdrantUrl: process.env.QDRANT_URL || "http://localhost:6333",
    ollamaUrl: process.env.OLLAMA_URL || "http://localhost:11434",
    collectionName: process.env.COLLECTION_NAME || "documents",
    pastorName: process.env.PASTOR_NAME || "Pastor",
    pastorCharacter:
        process.env.PASTOR_CHARACTER ||
        "A compassionate shepherd who teaches with wisdom, patience, and love, always pointing people to Christ and Scripture.",
};
