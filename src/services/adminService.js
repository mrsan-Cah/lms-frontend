import axios from "axios";

const API = "http://localhost:5000/api/admin";

export const registerAdmin = (data) => axios.post(`${API}/register`, data);
export const loginAdmin = (data) => axios.post(`${API}/login`, data);
