import data from "../../data/patients.ts";
import { v1 as uuid } from "uuid";
import type {
  NonSensitivePatient,
  NewPatient,
  Patient,
  Entry,
  NewEntry,
} from "../types.ts";
import patients from "../../data/patients.ts";

const getNonSensitivePatients = (): NonSensitivePatient[] => {
  return data.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
  }));
};

const findById = (id: string): Patient | undefined => {
  return data.find((patient) => patient.id === id);
};

const addPatient = (entry: NewPatient): Patient => {
  const newPatient = {
    id: uuid(),
    entries: [],
    ...entry,
  };

  data.push(newPatient);
  return newPatient;
};

const addEntry = (patientId: string, newEntry: NewEntry): Entry | undefined => {
  const patient = patients.find((p) => p.id === patientId);

  if (!patient) return undefined;

  const entry: Entry = { id: uuid(), ...newEntry };
  patient.entries.push(entry);
  return entry;
};

export default { getNonSensitivePatients, addPatient, findById, addEntry };
