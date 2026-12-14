import { Diagnosis, Entry } from "../../types";
import HospitalEntryDetails from "./HospitalEntryDetails";
import OccupationalHealthcareDetails from "./OccupationalHealthcareDetails";
import HealthCheckDetails from "./HealthCheckDetails";

const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`,
  );
};

const EntryDetails = ({
  entry,
  diagnoses,
}: {
  entry: Entry;
  diagnoses: Diagnosis[];
}) => {
  switch (entry.type) {
    case "Hospital":
      return <HospitalEntryDetails entry={entry} diagnoses={diagnoses} />;
    case "OccupationalHealthcare":
      return (
        <OccupationalHealthcareDetails entry={entry} diagnoses={diagnoses} />
      );
    case "HealthCheck":
      return <HealthCheckDetails entry={entry} diagnoses={diagnoses} />;
    default:
      return assertNever(entry);
  }
};

export default EntryDetails;
