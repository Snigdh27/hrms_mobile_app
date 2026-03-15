import axios from "axios";

const API = axios.create({
  baseURL: "http://65.1.236.135:5671/",
  headers: {
    "Content-Type": "application/json"
  }
});

export default API;