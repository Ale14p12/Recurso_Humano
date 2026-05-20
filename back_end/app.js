require('dotenv').config();
const express = require('express');
const cors = require('cors');

const apiRoutes = require('./src/routes/apiRoutes');
const { sequelize } = require('./src/models');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Montar rutas de la API bajo /api
app.use('/api', apiRoutes);

// Exportar la aplicación para ser usada por index.js o pruebas
module.exports = app;
