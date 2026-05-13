/**
 * Same-tab localStorage updates do not fire the native `storage` event.
 * Call `broadcastAuthChange()` after login/logout so Header and other UI sync.
 */

export function readLoggedInFromStorage() {
  if (typeof window === 'undefined') {
    return false;
  }

  const keys = ['userId', 'user_id', 'uid', 'id'];
  const hasDirectId = keys.some((key) => {
    const value = localStorage.getItem(key);
    return Boolean(value && value.trim());
  });

  const hasAuthToken = Boolean(localStorage.getItem('token')?.trim());

  let hasUserObjectId = false;
  try {
    const userRaw = localStorage.getItem('user');
    if (userRaw) {
      const user = JSON.parse(userRaw);
      hasUserObjectId = Boolean(user?.id || user?.userId || user?.user_id);
    }
  } catch {
    hasUserObjectId = false;
  }

  return hasDirectId || hasUserObjectId || hasAuthToken;
}

export function clearAuthCookies() {
  if (typeof document === 'undefined') return;
  const cookies = document.cookie.split(';');
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i];
    const eqPos = cookie.indexOf('=');
    const name = eqPos > -1 ? cookie.substring(0, eqPos).trim() : cookie.trim();
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
  }
}

export function broadcastAuthChange() {
  if (typeof window === 'undefined') {
    return;
  }
  window.dispatchEvent(new CustomEvent('sol7-auth-change'));
  window.dispatchEvent(new Event('storage'));
}

/** Parsed `user` object from localStorage (best-effort). */
export function readStoredUserJson() {
  if (typeof window === 'undefined') {
    return {};
  }
  try {
    return JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    return {};
  }
}

/**
 * Avatar + display name for header chip (Firebase Google user + stored email/password user).
 * @param {object | null | undefined} firebaseUser - Firebase User or null
 */
export function computeHeaderProfile(firebaseUser) {
  const stored = readStoredUserJson();

  const email =
    firebaseUser?.email?.trim() ||
    stored.email?.trim() ||
    '';

  let displayName =
    firebaseUser?.displayName?.trim() ||
    stored.name?.trim() ||
    stored.fullName?.trim() ||
    stored.displayName?.trim() ||
    stored.full_name?.trim() ||
    '';

  if (!displayName && email) {
    displayName = email.split('@')[0] || '';
  }

  if (!displayName) {
    displayName = 'Profile';
  }

  const avatarSrc =
    firebaseUser?.photoURL ||
    stored.photoURL?.trim() ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=3A86FF&color=fff&size=64`;

  return { displayName, avatarSrc };
}
