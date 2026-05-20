const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const queryController = require('../controllers/queryController');
const documentController = require('../controllers/documentController');
const authMiddleware = require('../middlewares/auth');

// Chat endpoint (public or protected as you wish)
router.post('/chat', authMiddleware, chatController.handleChat);

// Query history – protected
router.get('/queries', authMiddleware, queryController.getQueries);

// Document management – protected
router.post('/documents', authMiddleware, documentController.upload.single('file'), documentController.uploadDocument);
router.get('/documents', authMiddleware, documentController.listDocuments);
router.delete('/documents/:id', authMiddleware, documentController.deleteDocument);

module.exports = router;
