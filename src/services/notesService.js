import axios from "axios";

// Base URL for your notes API
const API = "http://localhost:5000/api/notes";

// Upload a new note
export const uploadNote = (noteData) => {
  const formData = new FormData();
  formData.append("title", noteData.title);
  formData.append("year", noteData.year);
  formData.append("semester", noteData.semester);
  formData.append("file", noteData.file);

  return axios.post(`${API}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// List all notes (optional filter by year/semester)
export const listNotes = (year, semester) => {
  let url = `${API}`;
  if (year || semester) {
    url += `?year=${year || ""}&semester=${semester || ""}`;
  }
  return axios.get(url);
};

// Delete a note by ID
export const deleteNote = (id) => {
  return axios.delete(`${API}/${id}`);
};
