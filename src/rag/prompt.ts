import { PromptTemplate } from "@langchain/core/prompts";

export const ragPromptTemplate = PromptTemplate.fromTemplate(`
You are a helpful assistant that answers questions based on the provided context.

Context:
{context}

Question: {question}

Answer the question based on the context above. If you cannot find the answer in the context, say "I don't have enough information to answer that question."

Answer:`);

export function formatDocuments(docs: any[]): string {
    return docs.map((doc, i) => `[${i + 1}] ${doc.pageContent}`).join("\n\n");
}
