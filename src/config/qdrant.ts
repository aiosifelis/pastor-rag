import { config } from "./env";

export const qdrantConfig = {
    url: config.qdrantUrl,
    collectionName: config.collectionName,
    vectorSize: 768, // Default for nomic-embed-text
};
