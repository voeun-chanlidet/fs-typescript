import axios from "axios";
import type { NonSensitiveDiary } from "../types";

const baseUrl = "http://localhost:3000/api/diaries";

const getAll = () => {
  return axios
    .get<NonSensitiveDiary[]>(baseUrl)
    .then((response) => response.data);
};

export default { getAll };
