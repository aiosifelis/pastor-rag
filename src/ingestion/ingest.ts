import { loadDocuments } from "./loadDocuments";
import { splitDocuments } from "./splitDocuments";
import { embeddings } from "./embeddings";
import { qdrant, ensureCollection } from "../vectorstore/qdrantClient";
import { QdrantVectorStore } from "@langchain/community/vectorstores/qdrant";
import { qdrantConfig } from "../config/qdrant";

export async function runIngestion(dataPath: string = "./data/docs") {
    try {
        console.log("Starting ingestion pipeline...");

        // Step 1: Ensure Qdrant collection exists
        await ensureCollection();

        // Step 2: Load documents
        const docs = await loadDocuments(dataPath);

        if (docs.length === 0) {
            console.log("No documents found to ingest");
            return;
        }

        // Step 3: Split documents into chunks
        const splitDocs = await splitDocuments(docs);

        // Step 4: Create embeddings and store in Qdrant
        console.log("Creating embeddings and storing in Qdrant...");
        await QdrantVectorStore.fromDocuments(splitDocs, embeddings, {
            url: qdrantConfig.url,
            collectionName: qdrantConfig.collectionName,
        });

        console.log("Ingestion completed successfully!");
    } catch (error) {
        console.error("Error during ingestion:", error);
        throw error;
    }
}
