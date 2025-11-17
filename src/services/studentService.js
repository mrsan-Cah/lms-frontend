import axios from "axios";

const API = "http://localhost:5000/api/students";

export const addStudent = (data, token) =>
  axios.post(`${API}/add`, data, { headers: { Authorization: `Bearer ${token}` } });

export const listStudents = (token) =>
  axios.get(`${API}/list`, { headers: { Authorization: `Bearer ${token}` } });

export const loginStudent = (data) => axios.post(`${API}/login`, data);
