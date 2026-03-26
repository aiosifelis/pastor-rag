import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { Document } from "@langchain/core/documents";
import path from "path";

export async function splitDocuments(docs: Document[]) {
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 200,
    });

    const splitDocs = await splitter.splitDocuments(docs);

    // Enhance metadata for each chunk
    const enrichedDocs = splitDocs.map((doc, index) => {
        const sourcePath = doc.metadata.source || "unknown";
        const fileName = path.basename(sourcePath);

        return new Document({
            pageContent: doc.pageContent,
            metadata: {
                ...doc.metadata,
                fileName: fileName,
                documentName: fileName.replace(/\.[^/.]+$/, ""), // Remove extension
                chunkIndex: index,
                chunkSize: doc.pageContent.length,
                ingestedAt: new Date().toISOString(),
            },
        });
    });

    console.log(`Split into ${enrichedDocs.length} chunks`);
    return enrichedDocs;
}
