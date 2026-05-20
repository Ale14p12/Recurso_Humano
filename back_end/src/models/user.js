const pool = require('../config/db');

// Tabla: users
// Campos: id (PK, auto increment), username (VARCHAR), email (VARCHAR), password_hash (VARCHAR), role (VARCHAR), created_at (TIMESTAMP), updated_at (TIMESTAMP)

module.exports = {
  /**
   * Crea un nuevo usuario.
   * @param {{username:string, email:string, passwordHash:string, role:string}} userData
   * @returns {Promise<number>} id del usuario creado
   */
  createUser: async (userData) => {
    const { username, email, passwordHash, role } = userData;
    const [result] = await pool.execute(
      `INSERT INTO users (username, email, password_hash, role, created_at, updated_at)
       VALUES (?, ?, ?, ?, NOW(), NOW())`,
      [username, email, passwordHash, role]
    );
    return result.insertId;
  },

  /**
   * Obtiene un usuario por su id.
   */
  getUserById: async (id) => {
    const [rows] = await pool.execute('SELECT id, username, email, role, created_at, updated_at FROM users WHERE id = ?', [id]);
    return rows[0] || null;
  },

  /**
   * Busca usuario por email (para login).
   */
  getUserByEmail: async (email) => {
    const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  },

  /**
   * Actualiza datos del usuario.
   */
  updateUser: async (id, fields) => {
    const allowed = ['username', 'email', 'password_hash', 'role'];
    const set = [];
    const params = [];
    for (const key of allowed) {
      if (fields[key] !== undefined) {
        set.push(`${key} = ?`);
        params.push(fields[key]);
      }
    }
    if (set.length === 0) return false;
    params.push(id);
    const sql = `UPDATE users SET ${set.join(', ')}, updated_at = NOW() WHERE id = ?`;
    const [result] = await pool.execute(sql, params);
    return result.affectedRows > 0;
  },

  /**
   * Elimina un usuario.
   */
  deleteUser: async (id) => {
    const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};
