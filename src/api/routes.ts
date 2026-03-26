import { Router } from "express";
import { askQuestion, askQuestionStream } from "../rag/queryService";
import Benchmark from "../benchmark";

const router = Router();

router.post("/ask", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question) {
            return res.status(400).json({ error: "Question is required" });
        }

        const benchmark = new Benchmark("Ask Question Route");

        const result = await benchmark.countTime("Ask Question", () =>
            askQuestion(question, benchmark),
        );

        console.table(benchmark.timings);

        res.json({ result, task: benchmark.name, timings: benchmark.timings });
    } catch (error) {
        console.error("Error in /ask route:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

router.post("/ask-stream", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question) {
            return res.status(400).json({ error: "Question is required" });
        }

        // Set headers for SSE (Server-Sent Events)
        res.setHeader("Content-Type", "text/event-stream");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("Connection", "keep-alive");
        res.setHeader("Access-Control-Allow-Origin", "*");

        const benchmark = new Benchmark("Ask Question Stream Route");

        console.log(`Streaming answer for: ${question}`);

        // Send initial metadata
        res.write(`data: ${JSON.stringify({ type: "start", question })}\n\n`);

        // Stream the answer
        for await (const chunk of askQuestionStream(question, benchmark)) {
            res.write(
                `data: ${JSON.stringify({ type: "chunk", content: chunk })}\n\n`,
            );
        }

        // Send completion message
        res.write(
            `data: ${JSON.stringify({ type: "done", timings: benchmark.timings })}\n\n`,
        );

        // Log timings to console
        console.table(benchmark.timings);
        res.end();
    } catch (error) {
        console.error("Error in /ask-stream route:", error);
        res.write(
            `data: ${JSON.stringify({ type: "error", error: "Internal server error" })}\n\n`,
        );
        res.end();
    }
});

router.get("/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default router;
