import express from "express";
const router = express.Router();

// Minimal mock login for demo
router.post("/login", (req, res) => {
  const { email, role } = req.body;
  res.json({
    token: "demo-token",
    user: { _id: "u123", name: email.split("@")[0] || "User", role: role || "patient" }
  });
});

export default router;
