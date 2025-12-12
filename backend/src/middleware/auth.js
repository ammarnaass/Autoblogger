import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
  // Skip auth for health check and login
  if (req.path === '/health' || req.path === '/login') {
    return next();
  }

  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'No token provided',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'demo-secret');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token',
    });
  }
};

export const generateToken = (data) => {
  return jwt.sign(data, process.env.JWT_SECRET || 'demo-secret', {
    expiresIn: '7d',
  });
};
