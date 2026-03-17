import { Ollama } from "@langchain/community/llms/ollama";
import { config } from "../config/env";

export const llm = new Ollama({
    baseUrl: config.ollamaUrl,
    model: "llama3",
    temperature: 0,
});

export async function testLLMConnection() {
    try {
        const response = await llm.invoke(
            "Hello! Please respond with just 'OK'",
        );
        console.log("LLM connection test successful:", response);
        return true;
    } catch (error) {
        console.error("LLM connection test failed:", error);
        return false;
    }
}
