import { runIngestion } from "../src/ingestion/ingest";

async function main() {
    try {
        console.log("==============================");
        console.log("Starting Document Ingestion");
        console.log("==============================\n");

        const dataPath = process.argv[2] || "./data/docs";
        console.log(`Data path: ${dataPath}\n`);

        await runIngestion(dataPath);

        console.log("\n==============================");
        console.log("Ingestion Complete!");
        console.log("==============================");
        process.exit(0);
    } catch (error) {
        console.error("\n==============================");
        console.error("Ingestion Failed!");
        console.error("==============================");
        console.error(error);
        process.exit(1);
    }
}

main();
