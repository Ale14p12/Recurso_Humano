const API_URL = 'http://localhost:3000/api';

/**
 * Enviar mensaje al bot RAG.
 */
export const sendMessageToBot = async (message) => {
    try {
        const response = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message })
        });

        if (!response.ok) {
            throw new Error('Error en la respuesta del servidor');
        }

        const data = await response.json();
        return data.data; // { reply: string, sources: string[] }
    } catch (error) {
        console.error("Error comunicándose con la API:", error);
        throw error;
    }
};
