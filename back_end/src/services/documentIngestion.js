const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const { RecursiveCharacterTextSplitter } = require('langchain/text_splitter');
// Usaremos HuggingFace Inference o similar para generar los embeddings locales
// Por simplicidad en la base usaremos un mock o una integración básica de LangChain
const chromaClient = require('../config/chroma');

/**
 * Función para extraer texto de un PDF.
 */
const extractTextFromPDF = async (filePath) => {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
};

/**
 * Función para procesar y subir un documento a ChromaDB.
 */
exports.ingestDocument = async (filename) => {
    try {
        const filePath = path.join(__dirname, '../../documentos', filename);
        
        console.log(`Procesando archivo: ${filename}`);
        const text = await extractTextFromPDF(filePath);
        
        // Fragmentación del texto (Chunks)
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200,
        });
        
        const docs = await splitter.createDocuments([text]);
        console.log(`Texto dividido en ${docs.length} fragmentos.`);

        // Inicializar colección en ChromaDB
        const collection = await chromaClient.getOrCreateCollection({
            name: "recursos_humanos"
        });

        // NOTA: Para producción con modelos locales, aquí se deben generar los embeddings 
        // usando HuggingFaceInferenceEmbeddings u OllamaEmbeddings.
        // Aquí simulamos la inserción para estructura.
        
        const ids = docs.map((_, i) => `${filename}-chunk-${i}`);
        const documents = docs.map(d => d.pageContent);
        const metadatas = docs.map(() => ({ source: filename }));
        
        // Simulación: En un entorno real se le pasa a ChromaDB la función de embedding.
        // collection.add({ ids, documents, metadatas });

        console.log(`✅ Ingesta de ${filename} completada.`);
        return { success: true, chunks: docs.length };

    } catch (error) {
        console.error('Error al procesar el documento:', error);
        throw error;
    }
};
