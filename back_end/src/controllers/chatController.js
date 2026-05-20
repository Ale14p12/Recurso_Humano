const ragService = require('../services/ragService');

/**
 * Controlador para manejar la interacción de chat del usuario.
 */
exports.handleChat = async (req, res) => {
    try {
        const { message, userId } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'El mensaje es requerido.' });
        }

        // Llamar al servicio que contiene la lógica RAG
        const response = await ragService.processQuery(message);

        return res.status(200).json({
            success: true,
            data: response
        });

    } catch (error) {
        console.error('Error en chatController:', error);
        return res.status(500).json({ error: 'Ocurrió un error al procesar tu solicitud.' });
    }
};
