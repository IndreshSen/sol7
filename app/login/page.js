'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithPopup, signInWithRedirect } from 'firebase/auth';
import styles from './page.module.css';
import { auth, googleProvider } from '@/lib/firebase';

const API_BASE_URL = 'http://192.168.29.45:5000';

export default function LoginPage() {
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setError('');
    setSuccess('');

    try {
      await signInWithPopup(auth, googleProvider);
      router.push('/');
      router.refresh();
    } catch (err) {
      if (err?.code === 'auth/popup-blocked' || err?.code === 'auth/cancelled-popup-request') {
        await signInWithRedirect(auth, googleProvider);
        return;
      }
      setError('Google login failed. Please try again.');
      setGoogleLoading(false);
    }
  };

  const callAuthApi = async (payload) => {
    const signupPaths = ['/register', '/auth/signup', '/signup'];
    const signinPaths = ['/auth/signin', '/auth/login', '/signin', '/login'];
    const pathsToTry = isSignup ? signupPaths : signinPaths;

    for (const path of pathsToTry) {
      try {
        const response = await fetch(`${API_BASE_URL}${path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          let data = {};
          try {
            data = await response.json();
          } catch {
            data = {};
          }
          return data;
        }

        if (response.status !== 404) {
          let data = {};
          try {
            data = await response.json();
          } catch {
            data = {};
          }
          throw new Error(data?.message || 'Request failed. Please check details and try again.');
        }
      } catch (requestError) {
        if (requestError.message !== 'Failed to fetch') {
          throw requestError;
        }
      }
    }

    throw new Error(`Could not connect to backend at ${API_BASE_URL}.`);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormLoading(true);
    setError('');
    setSuccess('');

    try {
      const payload = isSignup
        ? {
            name: formData.fullName.trim(),
            email: formData.email.trim(),
            password: formData.password,
          }
        : {
            email: formData.email.trim(),
            password: formData.password,
          };

      const data = await callAuthApi(payload);

      if (isSignup) {
        setSuccess(data?.message || 'Account created successfully. Please sign in.');
        setIsSignup(false);
        setFormData((prev) => ({
          ...prev,
          fullName: '',
          password: '',
        }));
      } else {
        setSuccess(data?.message || 'Login successful.');
        router.push('/');
      }
    } catch (submitError) {
      setError(submitError.message || 'Something went wrong.');
    } finally {
      setFormLoading(false);
    }
  };

  const goBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push('/');
  };

  return (
    <section className={styles.wrapper}>
      <div className={styles.bgGlowLeft} />
      <div className={styles.bgGlowRight} />

      <header className={styles.topRow}>
        <div className={styles.brandWrap}>
          <button type="button" className={styles.backBtn} onClick={goBack} aria-label="Go back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <p className={styles.brand}>SOL7</p>
        </div>
        <p className={styles.tagline}>Join the elite student marketplace</p>
      </header>

      <main className={styles.main}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h1 className={styles.title}>{isSignup ? 'Create Account' : 'Welcome Back'}</h1>
              <p className={styles.subtitle}>
                {isSignup ? 'Start your student journey today.' : 'Sign in to your student account'}
              </p>
            </div>
            <button type="button" className={styles.closeBtn} onClick={() => router.push('/')} aria-label="Close">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            {isSignup ? (
              <label className={styles.field}>
                <span className={styles.iconWrap}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21a8 8 0 1 0-16 0" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  value={formData.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  type="text"
                  placeholder="Full Name"
                  required
                />
              </label>
            ) : null}

            {!isSignup ? <p className={styles.fieldLabel}>Email Address</p> : null}
            <label className={styles.field}>
              <span className={styles.iconWrap}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <input
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                type="email"
                placeholder={isSignup ? 'Email Address' : 'student@university.edu'}
                required
              />
            </label>

            <div className={styles.passwordRow}>
              <p className={styles.fieldLabel}>Password</p>
              {!isSignup ? <button type="button" className={styles.forgotBtn}>Forgot?</button> : null}
            </div>
            <label className={styles.field}>
              <span className={styles.iconWrap}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              </span>
              <input
                value={formData.password}
                onChange={(e) => updateField('password', e.target.value)}
                type={showPassword ? 'text' : 'password'}
                placeholder={isSignup ? 'Password' : '••••••••'}
                required
              />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPassword((prev) => !prev)} aria-label="Toggle password visibility">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </label>

            <button className={styles.primaryBtn} type="submit" disabled={formLoading}>
              {formLoading ? 'Please wait...' : isSignup ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className={styles.divider}>
            <span />
            <p>OR</p>
            <span />
          </div>

          <button type="button" className={styles.googleBtn} onClick={handleGoogleLogin} disabled={googleLoading}>
            <svg className={styles.googleIcon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.23 36 24 36c-6.627 0-12-5.373-12-12S17.373 12 24 12c3.059 0 5.842 1.154 7.956 3.044l5.657-5.657C34.045 6.053 29.273 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
              <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 16.108 18.961 12 24 12c3.059 0 5.842 1.154 7.956 3.044l5.657-5.657C34.045 6.053 29.273 4 24 4c-7.682 0-14.347 4.337-17.694 10.691z" />
              <path fill="#4CAF50" d="M24 44c5.169 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.149 35.091 26.704 36 24 36c-5.209 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.5 39.556 16.227 44 24 44z" />
              <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.048 12.048 0 0 1-4.084 5.571l.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
            </svg>
            {googleLoading ? 'Signing in...' : 'Continue with Google'}
          </button>

          {error ? <p className={styles.errorText}>{error}</p> : null}
          {success ? <p className={styles.successText}>{success}</p> : null}

          <p className={styles.switchText}>
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              className={styles.switchBtn}
              onClick={() => {
                setIsSignup((prev) => !prev);
                setError('');
                setSuccess('');
              }}
            >
              {isSignup ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>
      </main>

      <footer className={styles.footer}>
        <p className={styles.footerCopy}>© 2024 SOL7 Student Marketplace. Built for students, by students.</p>
        <div className={styles.footerLinks}>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms-and-conditions">Terms of Service</a>
          <a href="/help-center">Student Safety</a>
        </div>
      </footer>
    </section>
  );
}
