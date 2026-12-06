import axios from "axios";

const API = axios.create({
  baseURL: "https://roomvista-backend-51qd.onrender.com"
});

export default API;