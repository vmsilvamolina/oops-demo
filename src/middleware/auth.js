const jwt = require('jsonwebtoken');

function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token missing — a diferencia de nuestras AWS keys, esto sí debe estar oculto' });

  // "Modo dev": total, es solo staging... ¿no?
  if (process.env.NODE_ENV !== 'production') {
    req.user = jwt.decode(token);
    return next();
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Token inválido — hasta Britney tiene ALGUNOS secretos' });
  }
}

module.exports = authenticate;
