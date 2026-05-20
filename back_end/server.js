require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./src/models');
const apiRoutes = require('./src/routes/apiRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API routes
app.use('/api', apiRoutes);

// Sync DB and start server
const PORT = process.env.PORT || 3000;
sequelize.authenticate()
  .then(() => console.log('Conexión a la base de datos establecida'))
  .catch(err => console.error('Error al conectar DB:', err));

sequelize.sync({ alter: true })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error('Error al sincronizar DB:', err));
