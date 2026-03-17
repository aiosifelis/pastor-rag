import { Router } from "express";
import { askQuestion } from "../rag/queryService";

const router = Router();

router.post("/ask", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question) {
            return res.status(400).json({ error: "Question is required" });
        }

        const result = await askQuestion(question);
        res.json(result);
    } catch (error) {
        console.error("Error in /ask route:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

router.get("/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default router;
