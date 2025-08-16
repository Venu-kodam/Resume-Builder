// lib/api.js
const API_URL = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export async function createResume(data) {
  const res = await fetch(`${API_URL}/resumes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create resume");
  return res.json();
}

export async function getResume(id) {
  const res = await fetch(`${API_URL}/resumes/${id}`);
  if (!res.ok) throw new Error("Resume not found");
  return res.json();
}

export async function updateResume(id, data) {
  const res = await fetch(`${API_URL}/resumes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update resume");
  return res.json();
}

export async function deleteResume(id) {
  const res = await fetch(`${API_URL}/resumes/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete resume");
  return res.json();
}


export async function analyzeResume(id) {
  const res = await fetch(`${API}/resumes/${id}/analyze`, {
    method: 'POST'
  });
  if (!res.ok) throw new Error('Failed to analyze resume');
  return res.json();
}