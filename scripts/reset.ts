import { resetCollection } from "../src/vectorstore/qdrantClient";

async function main() {
    console.log("==============================");
    console.log("Resetting Qdrant Collection");
    console.log("==============================\n");

    try {
        await resetCollection();
        console.log("\n==============================");
        console.log("Reset Complete!");
        console.log("==============================");
        console.log("\nYou can now run:");
        console.log("  npm run ingest");
        console.log("\nto index your new documents.");
    } catch (error) {
        console.error("\n==============================");
        console.error("Reset Failed!");
        console.error("==============================");
        console.error(error);
        process.exit(1);
    }
}

main();
