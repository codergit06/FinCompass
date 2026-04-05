const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'fincompass_super_secret_key_123';

const auth = (req, res, next) => {
  // Get token from header
  const authHeader = req.header('authorization') || req.header('Authorization');
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Token is not valid' });
  }
};

module.exports = auth;
