const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');
require('dotenv').config();

// Configuración de la BD usando variables de entorno (ya definidas en .env)
const sequelize = new Sequelize(
  process.env.DB_NAME || 'rrhh_garnier',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false,
  }
);

// Importar modelos
const User = require('./user')(sequelize, DataTypes);
const Query = require('./query')(sequelize, DataTypes);
const QueryType = require('./queryType')(sequelize, DataTypes);

// Definir relaciones
User.hasMany(Query, { foreignKey: 'userId', as: 'queries' });
Query.belongsTo(User, { foreignKey: 'userId', as: 'user' });

QueryType.hasMany(Query, { foreignKey: 'queryTypeId', as: 'queries' });
Query.belongsTo(QueryType, { foreignKey: 'queryTypeId', as: 'type' });

module.exports = {
  sequelize,
  Sequelize,
  User,
  Query,
  QueryType,
};
