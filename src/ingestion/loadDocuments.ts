import { DirectoryLoader } from "langchain/document_loaders/fs/directory";
import { TextLoader } from "langchain/document_loaders/fs/text";
import { PDFLoader } from "langchain/document_loaders/fs/pdf";
import { DocxLoader } from "langchain/document_loaders/fs/docx";
import path from "path";

export async function loadDocuments(dirPath: string = "./data/docs") {
    try {
        const absolutePath = path.resolve(dirPath);

        const loader = new DirectoryLoader(absolutePath, {
            ".txt": (path) => new TextLoader(path),
            ".md": (path) => new TextLoader(path),
            ".pdf": (path) => new PDFLoader(path),
            ".docx": (path) => new DocxLoader(path),
        });

        const docs = await loader.load();
        console.log(`Loaded ${docs.length} documents from ${dirPath}`);
        return docs;
    } catch (error) {
        console.error("Error loading documents:", error);
        throw error;
    }
}
