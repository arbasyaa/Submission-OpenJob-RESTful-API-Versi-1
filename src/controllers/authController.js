const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const env = require('../config/env');
const AuthenticationError = require('../errors/AuthenticationError');
const InvariantError = require('../errors/InvariantError');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query(
      'SELECT id, password FROM users WHERE email = $1',
      [email]
    );

    if (!result.rowCount) {
      throw new AuthenticationError('Invalid credentials');
    }

    const user = result.rows[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      throw new AuthenticationError('Invalid credentials');
    }

    const accessToken = jwt.sign({ id: user.id }, env.ACCESS_TOKEN_KEY, {
      expiresIn: '3h',
    });
    const refreshToken = jwt.sign({ id: user.id }, env.REFRESH_TOKEN_KEY);

    await pool.query('INSERT INTO authentications (token) VALUES ($1)', [
      refreshToken,
    ]);

    return res.json({
      status: 'success',
      data: {
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    let decoded;

    try {
      decoded = jwt.verify(refreshToken, env.REFRESH_TOKEN_KEY);
    } catch (error) {
      throw new InvariantError('Invalid refresh token');
    }

    const tokenCheck = await pool.query(
      'SELECT token FROM authentications WHERE token = $1',
      [refreshToken]
    );

    if (!tokenCheck.rowCount) {
      throw new InvariantError('Invalid refresh token');
    }

    const accessToken = jwt.sign({ id: decoded.id }, env.ACCESS_TOKEN_KEY, {
      expiresIn: '3h',
    });

    return res.json({
      status: 'success',
      data: {
        accessToken,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    try {
      jwt.verify(refreshToken, env.REFRESH_TOKEN_KEY);
    } catch (error) {
      throw new InvariantError('Invalid refresh token');
    }

    const result = await pool.query(
      'DELETE FROM authentications WHERE token = $1',
      [refreshToken]
    );

    if (!result.rowCount) {
      throw new InvariantError('Refresh token not found');
    }

    return res.json({
      status: 'success',
      message: 'Logout success',
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { login, refresh, logout };
