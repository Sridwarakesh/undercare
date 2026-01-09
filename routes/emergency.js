import express from "express";
import { fcm } from "../server.js";
const router = express.Router();

const hospitals = [
  { name: "OneHealth Super Speciality Hospital", location: "Vandalur", phone: "044-12345678" },
  { name: "Annai Arul Hospital", location: "Mudichur Rd", phone: "044-87654321" },
  { name: "Kathir Memorial Hospital", location: "Kandigai", phone: "044-11223344" }
];

router.get("/nearby", (req, res) => {
  res.json(hospitals);
});

router.post("/book", async (req, res) => {
  const { patientName, qsofaScore, location, guardianToken } = req.body;

  try {
    if (guardianToken) {
      await fcm.send({
        notification: {
          title: "🚨 Sepsis Alert",
          body: `${patientName} high risk (qSOFA ${qsofaScore}) at ${location}`
        },
        token: guardianToken
      });
    }

    res.json({
      success: true,
      message: `Emergency booking created for ${patientName} (qSOFA ${qsofaScore}) at ${location}`
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
