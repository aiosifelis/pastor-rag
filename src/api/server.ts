import express from "express";
import routes from "./routes";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", routes);

// Root endpoint
app.get("/", (req, res) => {
    res.json({
        message: "Pastor RAG API",
        version: "1.0.0",
        endpoints: {
            health: "/api/health",
            ask: "/api/ask (POST)",
        },
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`RAG server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
    console.log(`Ask endpoint: http://localhost:${PORT}/api/ask`);
});

export default app;
