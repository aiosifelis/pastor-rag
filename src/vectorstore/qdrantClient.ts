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

export async function deleteCollection() {
    try {
        const collections = await qdrant.getCollections();
        const exists = collections.collections.some(
            (col) => col.name === qdrantConfig.collectionName,
        );

        if (exists) {
            await qdrant.deleteCollection(qdrantConfig.collectionName);
            console.log(
                `Collection '${qdrantConfig.collectionName}' deleted successfully`,
            );
            return true;
        } else {
            console.log(
                `Collection '${qdrantConfig.collectionName}' does not exist`,
            );
            return false;
        }
    } catch (error) {
        console.error("Error deleting collection:", error);
        throw error;
    }
}

export async function resetCollection() {
    try {
        console.log("Resetting collection...");
        await deleteCollection();
        await ensureCollection();
        console.log("Collection reset complete");
    } catch (error) {
        console.error("Error resetting collection:", error);
        throw error;
    }
}
