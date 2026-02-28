const API_URL = 'http://localhost:5000/api';

// Auth
export const registerUser = async (username, email, password) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password })
  });
  return res.json();
};

export const loginUser = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return res.json();
};

// Quiz
export const saveQuizScore = async (token, score, total) => {
  const res = await fetch(`${API_URL}/quiz/save`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ score, total })
  });
  return res.json();
};

export const getQuizScores = async (token) => {
  const res = await fetch(`${API_URL}/quiz/scores`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
};

export const getBestScore = async (token) => {
  const res = await fetch(`${API_URL}/quiz/best`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
};

// Bookmarks
export const getBookmarks = async (token) => {
  const res = await fetch(`${API_URL}/bookmarks`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
};

export const addBookmark = async (token, word) => {
  const res = await fetch(`${API_URL}/bookmarks/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(word)
  });
  return res.json();
};

export const removeBookmark = async (token, id) => {
  const res = await fetch(`${API_URL}/bookmarks/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
};

// Progress
export const getProgress = async (token) => {
  const res = await fetch(`${API_URL}/progress`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
};

export const updateProgress = async (token, data) => {
  const res = await fetch(`${API_URL}/progress/update`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
};