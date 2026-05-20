const path = require('path');
const fs = require('fs');
const { Document, User } = require('../models');
const multer = require('multer');

// Configuración de Multer (almacena en carpeta uploads)
const uploadDir = path.resolve(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `${unique}${ext}`);
  }
});

const upload = multer({ storage });

// POST /documents - subir un PDF (single file)
const uploadDocument = async (req, res) => {
  try {
    const userId = req.user.id;
    const file = req.file;
    if (!file) return res.status(400).json({ message: 'Archivo requerido' });
    const newDoc = await Document.create({
      filename: file.originalname,
      filepath: file.filename, // guardamos solo el nombre guardado
      userId,
    });
    res.status(201).json({ message: 'Documento subido', document: newDoc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al subir documento' });
  }
};

// GET /documents - listar documentos del usuario
const listDocuments = async (req, res) => {
  try {
    const userId = req.user.id;
    const docs = await Document.findAll({ where: { userId } });
    res.json(docs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al obtener documentos' });
  }
};

// DELETE /documents/:id - eliminar documento
const deleteDocument = async (req, res) => {
  try {
    const userId = req.user.id;
    const docId = req.params.id;
    const doc = await Document.findOne({ where: { id: docId, userId } });
    if (!doc) return res.status(404).json({ message: 'Documento no encontrado' });
    // borrar archivo del disco
    const fullPath = path.join(uploadDir, doc.filepath);
    if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
    await doc.destroy();
    res.json({ message: 'Documento eliminado' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al eliminar documento' });
  }
};

module.exports = { upload, uploadDocument, listDocuments, deleteDocument };
