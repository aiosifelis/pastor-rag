import { createRAGPipeline } from "./ragPipeline";

let ragChain: any = null;

export async function initializeRAG() {
    if (!ragChain) {
        ragChain = await createRAGPipeline();
        console.log("RAG pipeline initialized");
    }
    return ragChain;
}

export async function askQuestion(question: string) {
    try {
        const chain = await initializeRAG();

        console.log(`Processing question: ${question}`);
        const answer = await chain.invoke({ question });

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
