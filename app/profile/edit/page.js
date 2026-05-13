'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import {
  broadcastAuthChange,
  computeHeaderProfile,
  readStoredUserJson,
} from '@/lib/authBroadcast';
import { getStoredUserId, normalizeRemoteUser } from '@/lib/userApi';
import Footer from '@/components/Footer';
import styles from './page.module.css';

const GOALS = [
  { id: 'NEET', label: 'NEET', hint: 'Medical entrance focus' },
  { id: 'JEE', label: 'JEE', hint: 'Engineering entrance focus' },
];

const MAX_AVATAR_STORAGE_CHARS = 380_000;

function readStudyGoal() {
  const u = readStoredUserJson();
  const g = u.studyGoal || u.goal || u.examGoal;
  return g === 'JEE' ? 'JEE' : 'NEET';
}

export default function EditProfilePage() {
  const router = useRouter();
  const fileRef = useRef(null);

  const [fullName, setFullName] = useState('');
  const [goal, setGoal] = useState('NEET');
  const [avatarPreview, setAvatarPreview] = useState('');
  const [pendingAvatarDataUrl, setPendingAvatarDataUrl] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const [headerProfile, setHeaderProfile] = useState({
    displayName: 'Profile',
    avatarSrc: 'https://ui-avatars.com/api/?name=Profile&background=3A86FF&color=fff&size=64'
  });

  const loadFormFromStorage = useCallback(() => {
    const stored = readStoredUserJson();
    const firebaseUser = auth?.currentUser ?? null;
    const email =
      firebaseUser?.email?.trim() ||
      stored.email?.trim() ||
      '';
    let name =
      firebaseUser?.displayName?.trim() ||
      stored.name?.trim() ||
      stored.fullName?.trim() ||
      stored.displayName?.trim() ||
      '';
    if (!name && email) {
      name = email.split('@')[0] || '';
    }
    setFullName(name || '');
    setGoal(readStudyGoal());

    const photo =
      firebaseUser?.photoURL ||
      stored.photoURL?.trim() ||
      '';
    if (photo && (photo.startsWith('http') || photo.startsWith('data:'))) {
      setAvatarPreview(photo);
    } else {
      const display = name || 'Student';
      setAvatarPreview(
        `https://ui-avatars.com/api/?name=${encodeURIComponent(display)}&background=040817&color=fff&size=200`
      );
    }

    setHeaderProfile(computeHeaderProfile(firebaseUser));
  }, []);

  useEffect(() => {
    loadFormFromStorage();
    const unsub =
      auth &&
      onAuthStateChanged(auth, () => {
        loadFormFromStorage();
      });
    const onCustom = () => loadFormFromStorage();
    window.addEventListener('sol7-auth-change', onCustom);
    return () => {
      unsub?.();
      window.removeEventListener('sol7-auth-change', onCustom);
    };
  }, [loadFormFromStorage]);

  /** Merge server user from `GET /api/users/:id` (proxied to your backend). */
  useEffect(() => {
    let cancelled = false;

    const loadRemote = async () => {
      const uid = getStoredUserId();
      if (!uid) {
        return;
      }

      const token = localStorage.getItem('token')?.trim();
      const headers = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      try {
        const res = await fetch(`/api/users/${encodeURIComponent(uid)}`, {
          headers,
        });
        if (!res.ok || cancelled) {
          return;
        }
        const data = await res.json();
        if (cancelled) {
          return;
        }
        const u = normalizeRemoteUser(data);
        if (u.name) {
          setFullName(u.name);
        }
        setGoal(u.goal);
        if (u.photoURL && !u.photoURL.startsWith('data:')) {
          setAvatarPreview(u.photoURL);
        }
      } catch {
        // offline or backend down — local form already loaded
      }
    };

    loadRemote();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (pendingAvatarDataUrl) {
      setAvatarPreview(pendingAvatarDataUrl);
    }
  }, [pendingAvatarDataUrl]);

  const openFilePicker = () => fileRef.current?.click();

  const onFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result;
      if (typeof dataUrl !== 'string') {
        return;
      }
      if (dataUrl.length > MAX_AVATAR_STORAGE_CHARS) {
        setMessage({
          type: 'err',
          text: 'Image is too large. Please choose a smaller photo (under ~280KB).',
        });
        return;
      }
      setSelectedFile(file);
      setPendingAvatarDataUrl(dataUrl);
      setAvatarPreview(dataUrl);
      setMessage({ type: '', text: '' });
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSave = async () => {
    const trimmed = fullName.trim();
    if (!trimmed) {
      setMessage({ type: 'err', text: 'Please enter your full name.' });
      return;
    }

    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      let prev = {};
      try {
        prev = JSON.parse(localStorage.getItem('user') || '{}');
      } catch {
        prev = {};
      }

      const next = {
        ...prev,
        name: trimmed,
        fullName: trimmed,
        displayName: trimmed,
        studyGoal: goal,
        goal,
        examGoal: goal,
      };

      if (pendingAvatarDataUrl) {
        next.photoURL = pendingAvatarDataUrl;
      }

      const uid = getStoredUserId();
      const token = localStorage.getItem('token')?.trim();
      let serverMsg = '';

      if (uid) {
        try {
          const headers = {};
          if (token) {
            headers.Authorization = `Bearer ${token}`;
          }

          const formData = new FormData();
          formData.append('name', trimmed);
          formData.append('fullName', trimmed);
          formData.append('studyGoal', goal);
          formData.append('goal', goal);
          formData.append('examGoal', goal);
          if (selectedFile) {
            formData.append('image', selectedFile);
          } else if (pendingAvatarDataUrl) {
            // If it's still base64 (shouldn't happen with new logic but safe to keep)
            formData.append('photoURL', pendingAvatarDataUrl);
          }

          const res = await fetch(`/api/users/${encodeURIComponent(uid)}`, {
            method: 'PUT',
            headers,
            body: formData,
          });

          if (!res.ok) {
            let errBody = {};
            try {
              errBody = await res.json();
            } catch {
              errBody = {};
            }
            serverMsg =
              errBody?.message ||
              errBody?.error ||
              `Server returned ${res.status}.`;
          }
        } catch {
          serverMsg = 'Could not reach server.';
        }
      }

      if (serverMsg) {
        setMessage({ type: 'err', text: serverMsg });
        setSaving(false);
        return;
      }

      localStorage.setItem('user', JSON.stringify(next));
      broadcastAuthChange();
      setPendingAvatarDataUrl(null);

      router.push('/profile');
    } catch {
      setMessage({ type: 'err', text: 'Could not save. Try again.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <button
            type="button"
            className={styles.backBtn}
            onClick={() => router.push('/profile')}
            aria-label="Back to profile"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <span className={styles.brand}>SOL7</span>
        </div>

        <nav className={styles.topNav} aria-label="Section">
          <span className={styles.navActive}>Edit Profile</span>
          <Link href="/help-center" className={styles.navLink}>
            Help
          </Link>
        </nav>

        <div className={styles.topBarRight}>
          <button type="button" className={styles.iconGhost} aria-label="Notifications">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          <img
            src={
              headerProfile.avatarSrc ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(headerProfile.displayName)}&background=3A86FF&color=fff&size=64`
            }
            alt=""
            className={styles.headerAvatar}
            width={38}
            height={38}
          />
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.card}>
          <h1 className={styles.title}>Edit Profile</h1>
          <p className={styles.subtitle}>
            Keep your academic identity updated across the SOL7 network.
          </p>

          <div className={styles.photoBlock}>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className={styles.hiddenInput}
              onChange={onFileChange}
              aria-hidden
            />
            <div
              className={styles.photoCircle}
              role="button"
              tabIndex={0}
              onClick={openFilePicker}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openFilePicker();
                }
              }}
            >
              {avatarPreview ? (
                <img src={avatarPreview} alt="" className={styles.photoPreview} />
              ) : (
                <div className={styles.photoPlaceholder}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </div>
              )}
              <button
                type="button"
                className={styles.photoFab}
                aria-label="Upload photo"
                onClick={(e) => {
                  e.stopPropagation();
                  openFilePicker();
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </button>
            </div>
            <p className={styles.photoHint}>Tap to change photo</p>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="fullName">
              Full Name
            </label>
            <div className={styles.inputWrap}>
              <input
                id="fullName"
                className={styles.input}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                autoComplete="name"
              />
              <span className={styles.inputIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21a8 8 0 1 0-16 0" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
            </div>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>My Goal</span>
            <div className={styles.goalGrid}>
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`${styles.goalCard} ${goal === g.id ? styles.goalCardSelected : ''}`}
                  onClick={() => setGoal(g.id)}
                >
                  <span className={styles.goalRadio} aria-hidden />
                  <div className={styles.goalTitle}>{g.label}</div>
                  <div className={styles.goalHint}>{g.hint}</div>
                </button>
              ))}
            </div>
            <p className={styles.helper}>
              Selecting a goal optimizes your marketplace and study group recommendations.
            </p>
          </div>

          <button
            type="button"
            className={styles.saveBtn}
            onClick={handleSave}
            disabled={saving}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {saving ? 'Saving…' : 'Save Changes'}
          </button>

          {message.text ? (
            <p
              className={`${styles.message} ${message.type === 'ok' ? styles.messageOk : styles.messageErr}`}
            >
              {message.text}
            </p>
          ) : null}
        </div>
      </main>

      <div className={styles.footerWrap}>
        <Footer />
      </div>
    </div>
  );
}
