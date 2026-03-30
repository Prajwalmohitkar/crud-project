import axios from "axios";

export const studentUrl = axios.create({
  baseURL: "http://localhost:4000/student",
});
