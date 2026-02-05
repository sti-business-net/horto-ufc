import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export default function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  // Header não enviado
  if (!authHeader) {
    return res.status(401).json({ message: "Token não enviado" });
  }

  // Espera formato: Bearer TOKEN
  const parts = authHeader.split(" ");

  if (parts.length !== 2) {
    return res.status(401).json({ message: "Token mal formatado" });
  }

  const [scheme, token] = parts;

  if (scheme !== "Bearer") {
    return res.status(401).json({ message: "Token mal formatado" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    // expõe dados do usuário para as rotas
    req.user = {
      id: decoded.id,
      usuario: decoded.usuario,
      role: decoded.role
    };

    return next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido ou expirado" });
  }
}
