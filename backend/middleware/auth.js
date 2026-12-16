const jwt = require('jsonwebtoken');

// Put this before a route to make it "login only".
// The browser sends:  Authorization: Bearer <token>
module.exports = function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Please log in' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.userId; // now the route knows who is calling
    next();
  } catch (error) {
    res.status(401).json({ message: 'Your login has expired. Please log in again' });
  }
};
