import { OllamaEmbeddings } from "@langchain/community/embeddings/ollama";
import { config } from "../config/env";

export const embeddings = new OllamaEmbeddings({
    baseUrl: config.ollamaUrl,
    model: "nomic-embed-text",
});
