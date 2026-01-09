import express from "express";
const router = express.Router();

// In-memory demo data
let patientHistory = [
  { patientId: "u123", qsofa: 2, createdAt: Date.now() - 86400000 },
  { patientId: "u123", qsofa: 3, createdAt: Date.now() - 43200000 }
];

router.get("/doctor/:id", (req, res) => {
  res.json([
    { patientName: "John Doe", risk: "High", qSOFA: 3, qsofa: 3, reasons: ["Low BP", "High RR"], createdAt: Date.now() - 86400000 },
    { patientName: "Jane Roe", risk: "Moderate", qSOFA: 2, qsofa: 2, reasons: ["RR elevated"], createdAt: Date.now() - 43200000 }
  ]);
});

router.get("/guardian/:id", (req, res) => {
  res.json([
    { patientName: "John Doe", risk: "High", qsofa: 3, reasons: ["Emergency triggered"], location: "Vandalur", createdAt: Date.now() }
  ]);
});

router.get("/patient/:id", (req, res) => {
  const { id } = req.params;
  const history = patientHistory.filter(h => h.patientId === id);
  res.json(history);
});

export default router;
