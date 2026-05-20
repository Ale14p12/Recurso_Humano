const app = require('./app');
const { sequelize } = require('./src/models');

const PORT = process.env.PORT || 3000;

// Verificar conexión a la base de datos
sequelize.authenticate()
  .then(() => console.log('✅ Conexión a la base de datos establecida'))
  .catch(err => console.error('❌ Error al conectar DB:', err));

// Sincronizar modelos (en dev usamos alter:true)
sequelize.sync({ alter: true })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Servidor backend escuchando en http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error('❌ Error al sincronizar BD:', err));
