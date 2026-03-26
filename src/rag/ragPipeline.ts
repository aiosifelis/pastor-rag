import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { createRetriever } from "./retriever";
import { ragPromptTemplate, formatDocuments } from "./prompt";
import { llm } from "../llm/ollama";
import { embeddings } from "../ingestion/embeddings";
import { qdrant } from "../vectorstore/qdrantClient";
import { config } from "../config/env";

export async function createRAGPipeline() {
    const retriever = await createRetriever(embeddings, qdrant);

    const chain = RunnableSequence.from([
        {
            context: async (input: { question: string }) => {
                const docs = await retriever.getRelevantDocuments(
                    input.question,
                );
                return formatDocuments(docs);
            },
            question: (input: { question: string }) => input.question,
            pastorName: () => config.pastorName,
            pastorCharacter: () => config.pastorCharacter,
        },
        ragPromptTemplate,
        llm,
        new StringOutputParser(),
    ]);

    return chain;
}
