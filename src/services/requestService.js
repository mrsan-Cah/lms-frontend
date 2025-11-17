import axios from "axios";
const API = "http://localhost:5000/api/requests";

export const addRequest = (data) => axios.post(`${API}/add`, data);
export const listRequests = () => axios.get(`${API}/list`);
export const updateRequest = (id, status) => axios.put(`${API}/update/${id}`, { status });
