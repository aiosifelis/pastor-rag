import express from "express";
import path from "path";
import routes from "./routes";

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "../../public")));

// Routes
app.use("/api", routes);

// Root endpoint
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../../public/index.html"));
});

// Start server
app.listen(PORT, () => {
    console.log(`RAG server running on port ${PORT}`);
    console.log(`Chat UI: http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
    console.log(`Ask endpoint: http://localhost:${PORT}/api/ask`);
    console.log(`Stream endpoint: http://localhost:${PORT}/api/ask-stream`);
});

export default app;
