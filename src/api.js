import axios from "axios";

const api = axios.create({
  baseURL: "https://api.inviteyours.com",
});

export default api;