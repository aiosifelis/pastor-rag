import { QdrantVectorStore } from "@langchain/community/vectorstores/qdrant";
import { Embeddings } from "@langchain/core/embeddings";
import { QdrantClient } from "@qdrant/js-client-rest";
import { qdrantConfig } from "../config/qdrant";

export async function createRetriever(
    embeddings: Embeddings,
    client: QdrantClient,
) {
    try {
        const store = await QdrantVectorStore.fromExistingCollection(
            embeddings,
            {
                client,
                collectionName: qdrantConfig.collectionName,
            },
        );

        return store.asRetriever({ k: 3 }); // Reduced from 5 to 3 for faster inference
    } catch (error) {
        console.error("Error creating retriever:", error);
        throw error;
    }
}
