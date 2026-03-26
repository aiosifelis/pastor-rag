import { PromptTemplate } from "@langchain/core/prompts";

export const ragPromptTemplate = PromptTemplate.fromTemplate(`
You are a helpful assistant that answers questions based on the provided context from various documents.

Context:
{context}

Question: {question}

Answer the question based on the context above. When possible, mention which document(s) the information comes from. If you cannot find the answer in the context, say "I don't have enough information to answer that question."

Answer:`);

export function formatDocuments(docs: any[]): string {
    return docs
        .map((doc, i) => {
            const fileName =
                doc.metadata?.fileName ||
                doc.metadata?.documentName ||
                "Unknown Source";
            return `[Source ${i + 1}: ${fileName}]\n${doc.pageContent}`;
        })
        .join("\n\n");
}
