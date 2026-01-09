import express from "express";
const router = express.Router();

// In-memory store for demo
let patientHistory = [
  { patientId: "u123", qsofa: 2, createdAt: Date.now() - 86400000 },
  { patientId: "u123", qsofa: 3, createdAt: Date.now() - 43200000 }
];

// Simple qSOFA calculator (demo only)
function computeQsofa({ respiratoryRate, bloodPressure, mentalStatus }) {
  let score = 0;
  if (Number(respiratoryRate) >= 22) score += 1;
  const sbp = Number(String(bloodPressure).split("/")[0] || 0);
  if (sbp <= 100) score += 1;
  if (String(mentalStatus || "").toLowerCase().includes("altered")) score += 1;
  return score;
}

router.post("/upload", (req, res) => {
  const { patientId, temperature, heartRate, respiratoryRate, bloodPressure, mentalStatus } = req.body;

  const qsofa = computeQsofa({ respiratoryRate, bloodPressure, mentalStatus });
  patientHistory.push({ patientId, qsofa, createdAt: Date.now() });

  res.json({ success: true, message: "Vitals saved", qsofa });
});

export default router;
