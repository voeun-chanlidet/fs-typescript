import data from "../../data/patients.ts";
import { v1 as uuid } from "uuid";
import type { NonSensitivePatient, NewPatient, Patient } from "../types.ts";

const getNonSensitivePatients = (): NonSensitivePatient[] => {
  return data.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
  }));
};

const addPatient = (entry: NewPatient): Patient => {
  const newPatient = {
    id: uuid(),
    ...entry,
  };

  data.push(newPatient);
  return newPatient;
};

export default { getNonSensitivePatients, addPatient };
