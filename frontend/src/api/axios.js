import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:1800/api", // Replace with your API base URL
  withCredentials: true,
});
export default api;