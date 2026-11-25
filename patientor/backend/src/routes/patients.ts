import express from "express";
import patientService from "../services/patientService.ts";

const router = express.Router();

router.get("/", (_req, res) => {
  res.send(patientService.getNonSensitivePatients());
});

router.post("/", (req, res) => {
  const addedPatient = patientService.addPatient(req.body);
  res.json(addedPatient);
});

export default router;
