import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import { Typography } from "@mui/material";
import { Diagnosis, HospitalEntry } from "../../types";
import EntryFrame from "./EntryFrame";

interface Props {
  entry: HospitalEntry;
  diagnoses: Diagnosis[];
}

const HospitalEntryDetails = ({ entry, diagnoses }: Props) => (
  <EntryFrame entry={entry} diagnoses={diagnoses} icon={<LocalHospitalIcon />}>
    <Typography>
      discharge: {entry.discharge.date}, {entry.discharge.criteria}
    </Typography>
  </EntryFrame>
);

export default HospitalEntryDetails;
