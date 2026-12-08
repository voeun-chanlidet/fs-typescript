import data from "../../data/patients.ts";
import { v1 as uuid } from "uuid";
import type { NonSensitivePatient, NewPatient, Patient } from "../types.ts";

const getNonSensitivePatients = (): NonSensitivePatient[] => {
  return data.map(({ id, name, dateOfBirth, gender, occupation, entries }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
    entries,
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

export default { getNonSensitivePatients, addPatient, findById };
