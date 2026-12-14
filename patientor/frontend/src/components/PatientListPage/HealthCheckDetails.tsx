import FavoriteIcon from "@mui/icons-material/Favorite";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import { Diagnosis, HealthCheckEntry } from "../../types";
import EntryFrame from "./EntryFrame";

interface Props {
  entry: HealthCheckEntry;
  diagnoses: Diagnosis[];
}

const ratingColors: Record<HealthCheckEntry["healthCheckRating"], string> = {
  0: "green",
  1: "gold",
  2: "orange",
  3: "red",
};

const HealthCheckDetails = ({ entry, diagnoses }: Props) => (
  <EntryFrame
    entry={entry}
    diagnoses={diagnoses}
    icon={<MedicalServicesIcon />}
  >
    <FavoriteIcon sx={{ color: ratingColors[entry.healthCheckRating] }} />
  </EntryFrame>
);

export default HealthCheckDetails;
