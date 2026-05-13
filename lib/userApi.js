/**
 * Client helpers for `/api/users/:id` and local user id resolution.
 */

export function getStoredUserId() {
  if (typeof window === 'undefined') {
    return '';
  }

  const keys = ['userId', 'user_id', 'uid', 'id'];
  for (const k of keys) {
    const v = localStorage.getItem(k)?.trim();
    if (v) {
      return v;
    }
  }

  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    const id = u.id ?? u.userId ?? u.user_id;
    if (id !== undefined && id !== null && String(id).trim() !== '') {
      return String(id).trim();
    }
  } catch {
    return '';
  }

  return '';
}

/**
 * Normalize backend user JSON (handles `{ data: {...} }` wrappers).
 */
export function normalizeRemoteUser(raw) {
  if (!raw || typeof raw !== 'object') {
    return {
      name: '',
      email: '',
      goal: 'NEET',
      photoURL: '',
    };
  }

  const r =
    raw.data && typeof raw.data === 'object' && !Array.isArray(raw.data)
      ? { ...raw, ...raw.data }
      : raw;

  const name =
    r.name ||
    r.fullName ||
    r.full_name ||
    r.username ||
    r.displayName ||
    '';

  const email = r.email || r.user?.email || '';

  let g = r.studyGoal || r.goal || r.examGoal || r.targetExam || r.exam_goal || '';
  g = String(g).toUpperCase();
  const goal = g.includes('JEE') ? 'JEE' : 'NEET';

  const photoURL =
    r.photoURL ||
    r.photoUrl ||
    r.avatar ||
    r.profile_picture ||
    r.profilePicture ||
    r.image ||
    '';

  return {
    name: String(name).trim(),
    email: String(email).trim(),
    goal,
    photoURL: String(photoURL).trim(),
  };
}
