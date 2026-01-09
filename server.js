import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import admin from "firebase-admin";
import serviceAccount from "./firebase-key.json" with { type: "json" };

import authRoutes from "./routes/auth.js";
import alertRoutes from "./routes/alerts.js";
import emergencyRoutes from "./routes/emergency.js";
import vitalsRoutes from "./routes/vitals.js";

dotenv.config();
const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// Firebase Admin init
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
export const fcm = admin.messaging();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/vitals", vitalsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
