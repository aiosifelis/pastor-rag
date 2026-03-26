import Benchmark from "../benchmark";
import { createRAGPipeline } from "./ragPipeline";

let ragChain: any = null;

export async function initializeRAG(benchmark: Benchmark) {
    if (!ragChain) {
        ragChain = await benchmark.countTime("Create RAG Pipeline", () =>
            createRAGPipeline(),
        );
        console.log("RAG pipeline initialized");
    }
    return ragChain;
}

export async function askQuestion(question: string, benchmark: Benchmark) {
    try {
        const chain = await benchmark.countTime("Initialize RAG Pipeline", () =>
            initializeRAG(benchmark),
        );

        console.log(`Processing question: ${question}`);
        const answer = await benchmark.countTime("Invoke RAG Chain", () =>
            chain.invoke({ question }),
        );

        return {
            question,
            answer,
            timestamp: new Date().toISOString(),
        };
    } catch (error) {
        console.error("Error processing question:", error);
        throw error;
    }
}

export async function* askQuestionStream(
    question: string,
    benchmark: Benchmark,
) {
    try {
        const chain = await benchmark.countTime("Initialize RAG Pipeline", () =>
            initializeRAG(benchmark),
        );

        console.log(`Processing streaming question: ${question}`);

        const stream = await chain.stream({ question });

        for await (const chunk of stream) {
            yield chunk;
        }
    } catch (error) {
        console.error("Error processing streaming question:", error);
        throw error;
    }
}
