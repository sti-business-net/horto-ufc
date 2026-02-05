const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

const SECRET = "SEGREDO_SUPER_SEGURO";

router.post("/login", (req, res) => {
  const { usuario, senha } = req.body;

  // 🔐 login fake (depois liga no banco)
  if (usuario !== "admin" || senha !== "123456") {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }

  const token = jwt.sign(
    { usuario },
    SECRET,
    { expiresIn: "2h" }
  );

  res.json({ access_token: token });
});

module.exports = router;
