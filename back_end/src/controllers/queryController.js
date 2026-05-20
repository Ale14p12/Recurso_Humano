const { Query, QueryType, User } = require('../models');

// GET /queries?typeId=&page=&limit=
const getQueries = async (req, res) => {
  try {
    const userId = req.user.id;
    const { typeId, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    const where = { userId };
    if (typeId) where.queryTypeId = typeId;
    const { rows, count } = await Query.findAndCountAll({
      where,
      include: [{ model: QueryType, as: 'type', attributes: ['name'] }],
      order: [['createdAt', 'DESC']],
      limit: Number(limit),
      offset,
    });
    res.json({ total: count, page: Number(page), limit: Number(limit), data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error obteniendo historial' });
  }
};

module.exports = { getQueries };
