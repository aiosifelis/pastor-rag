import { qdrant } from "../src/vectorstore/qdrantClient";
import { config } from "../src/config/env";

async function validateSetup() {
    console.log("🔍 Validating RAG System Setup\n");
    console.log("=".repeat(50));

    let allPassed = true;

    // Check 1: Environment Variables
    console.log("\n1️⃣  Checking Environment Variables...");
    console.log(`   QDRANT_URL: ${config.qdrantUrl}`);
    console.log(`   OLLAMA_URL: ${config.ollamaUrl}`);
    console.log(`   COLLECTION_NAME: ${config.collectionName}`);
    console.log("   ✅ Environment variables loaded");

    // Check 2: Qdrant Connection
    console.log("\n2️⃣  Checking Qdrant Connection...");
    try {
        await qdrant.getCollections();
        console.log("   ✅ Qdrant is accessible");
    } catch (error) {
        console.log("   ❌ Cannot connect to Qdrant");
        console.log(`   Error: ${error}`);
        console.log("   Hint: Run 'docker compose -f docker/qdrant.yml up -d'");
        allPassed = false;
    }

    // Check 3: Ollama Connection
    console.log("\n3️⃣  Checking Ollama Connection...");
    try {
        const response = await fetch(`${config.ollamaUrl}/api/version`);
        if (response.ok) {
            const data = await response.json();
            console.log(
                `   ✅ Ollama is accessible (version: ${data.version || "unknown"})`,
            );
        } else {
            throw new Error("Non-200 response");
        }
    } catch (error) {
        console.log("   ❌ Cannot connect to Ollama");
        console.log("   Hint: Make sure Ollama is running");
        allPassed = false;
    }

    // Check 4: Check if collection exists
    console.log("\n4️⃣  Checking Vector Store Collection...");
    try {
        const collections = await qdrant.getCollections();
        const exists = collections.collections.some(
            (col) => col.name === config.collectionName,
        );

        if (exists) {
            const collectionInfo = await qdrant.getCollection(
                config.collectionName,
            );
            console.log(`   ✅ Collection '${config.collectionName}' exists`);
            console.log(`   Points count: ${collectionInfo.points_count}`);
        } else {
            console.log(
                `   ⚠️  Collection '${config.collectionName}' doesn't exist yet`,
            );
            console.log(
                "   Hint: Run 'npm run ingest' to create and populate it",
            );
        }
    } catch (error) {
        console.log("   ❌ Cannot check collection");
        allPassed = false;
    }

    // Summary
    console.log("\n" + "=".repeat(50));
    if (allPassed) {
        console.log("✅ All checks passed! System is ready.");
        console.log("\nNext steps:");
        console.log(
            "  1. Run 'npm run ingest' to load documents (if not done)",
        );
        console.log("  2. Run 'npm run dev' to start the server");
    } else {
        console.log("❌ Some checks failed. Please fix the issues above.");
    }
    console.log("=".repeat(50) + "\n");
}

validateSetup()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("Validation script error:", error);
        process.exit(1);
    });
