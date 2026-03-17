import { askQuestion } from "../src/rag/queryService";

/**
 * Example usage of the RAG system programmatically
 * Run with: ts-node scripts/example.ts
 */

async function main() {
    try {
        console.log("🤖 RAG System Example\n");
        console.log("=".repeat(60));

        const questions = [
            "What is machine learning?",
            "What are the benefits of RAG?",
            "What embedding model is used?",
        ];

        for (const question of questions) {
            console.log(`\n📝 Question: ${question}`);
            console.log("-".repeat(60));

            const result = await askQuestion(question);

            console.log(`💡 Answer: ${result.answer}`);
            console.log(`⏰ Timestamp: ${result.timestamp}`);
        }

        console.log("\n" + "=".repeat(60));
        console.log("✅ Example completed successfully!");
    } catch (error) {
        console.error("\n❌ Error:", error);
        process.exit(1);
    }
}

main();
