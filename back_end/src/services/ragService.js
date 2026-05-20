/**
 * Servicio encargado de procesar la lógica de RAG (Retrieval-Augmented Generation).
 * Aquí nos conectaremos a ChromaDB y al modelo LLM local.
 */
exports.processQuery = async (userQuery) => {
    // TODO: 1. Convertir 'userQuery' a embedding
    // TODO: 2. Buscar fragmentos similares en ChromaDB
    // TODO: 3. Construir el prompt con los fragmentos de PDF
    // TODO: 4. Enviar el prompt al LLM Local y retornar respuesta

    return {
        reply: "Esta es una respuesta simulada. Pronto conectaremos el modelo local.",
        sources: []
    };
};
