import axios from "axios";

const API = axios.create({
  baseURL: "https://zealous-possibility-production-b1ef.up.railway.app"
});

export default API;