import pool from '../../db/db.js'

export const getUserInfo = async (userId) => {
    let response;
    userId === '1' ? response = true : response = false;
    return response;
}

export const get = async () => {
    const result = await pool.query(`SELECT * FROM users`);
    return result.rows[0]
}