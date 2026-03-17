import axios from "axios";

// https://dcebe.nyalazone.ai/
// http://65.1.236.135:5671/
// http://0.0.0.0:5667/
const API = axios.create({
  baseURL: "http://192.168.1.52:5667/",
  headers: {
    "Content-Type": "application/json"
  }
});

export default API;