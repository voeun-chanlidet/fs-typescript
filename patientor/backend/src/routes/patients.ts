import express from "express";
import type { Request, Response } from "express";
import patientService from "../services/patientService.ts";
import type { Patient, NewPatient } from "../types.ts";
import { newPatientParser } from "../middleware.ts";

const router = express.Router();

router.get("/", (_req, res) => {
  res.send(patientService.getNonSensitivePatients());
});

router.get("/:id", (req, res) => {
  const id = req.params.id;
  res.send(patientService.findById(id));
});

router.post(
  "/",
  newPatientParser,
  (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
    const addedPatient = patientService.addPatient(req.body);
    res.json(addedPatient);
  },
);

export default router;
