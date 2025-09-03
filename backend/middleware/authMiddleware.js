const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {


  const authHeader = req.header('Authorization');


  const token = authHeader ? authHeader.replace('Bearer ', '') : null;


  if (!token) {
    console.log('No token provided in the request');
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = { id: decoded.userId };
    next();
  } catch (err) {
    console.error('JWT verification error:', err);
    res.status(401).json({ message: 'Token is not valid', error: err.message });
  }
};

module.exports = authMiddleware;
