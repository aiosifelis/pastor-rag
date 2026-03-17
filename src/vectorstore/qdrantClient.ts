import { QdrantClient } from "@qdrant/js-client-rest";
import { qdrantConfig } from "../config/qdrant";

export const qdrant = new QdrantClient({
    url: qdrantConfig.url,
});

export async function ensureCollection() {
    try {
        const collections = await qdrant.getCollections();
        const exists = collections.collections.some(
            (col) => col.name === qdrantConfig.collectionName,
        );

        if (!exists) {
            await qdrant.createCollection(qdrantConfig.collectionName, {
                vectors: {
                    size: qdrantConfig.vectorSize,
                    distance: "Cosine",
                },
            });
            console.log(
                `Collection '${qdrantConfig.collectionName}' created successfully`,
            );
        } else {
            console.log(
                `Collection '${qdrantConfig.collectionName}' already exists`,
            );
        }
    } catch (error) {
        console.error("Error ensuring collection:", error);
        throw error;
    }
}
