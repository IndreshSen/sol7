const API_BASE = 'http://147.93.27.100:5005/api';

export async function fetchFeed(filter = 'latest') {
  const res = await fetch(`${API_BASE}/feed?filter=${filter}`, { next: { revalidate: 60 } });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchPost(postId) {
  const res = await fetch(`${API_BASE}/feed?filter=latest`, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  const posts = await res.json();
  return posts.find(p => p.id == postId) || null;
}

export async function fetchAnswers(postId) {
  const res = await fetch(`${API_BASE}/feed/${postId}/answers?sort=top`, { next: { revalidate: 60 } });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchTeachers() {
  const res = await fetch(`${API_BASE}/teachers`, { next: { revalidate: 120 } });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchTeacher(teacherId) {
  const teachers = await fetchTeachers();
  return teachers.find(t => t.id == teacherId) || null;
}

export async function fetchTeacherReviews(teacherId) {
  const res = await fetch(`${API_BASE}/teachers/${teacherId}/reviews`, { next: { revalidate: 120 } });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchTags() {
  const res = await fetch(`${API_BASE}/tags`, { next: { revalidate: 300 } });
  if (!res.ok) return [];
  return res.json();
}
