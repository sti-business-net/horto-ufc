import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", authMiddleware, (req, res) => {
  return res.status(200).json({
    message: "Acesso autorizado",
    user: req.user,
  });
});

export default router;
