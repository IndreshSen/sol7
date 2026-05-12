'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithPopup, signInWithRedirect } from 'firebase/auth';
import styles from './page.module.css';
import { auth, googleProvider } from '@/lib/firebase';

const API_BASE_URL = 'http://192.168.29.45:5000';
const OTP_LENGTH = 6;

const extractUserId = (responseData) => {
  const candidates = [
    responseData?.userId,
    responseData?.user_id,
    responseData?.id,
    responseData?.data?.userId,
    responseData?.data?.user_id,
    responseData?.data?.id,
    responseData?.user?.id,
    responseData?.data?.user?.id,
  ];

  for (const value of candidates) {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      return String(value).trim();
    }
  }

  return '';
};

export default function LoginPage() {
  const router = useRouter();
  const otpRefs = useRef([]);

  const [isSignup, setIsSignup] = useState(true);
  const [otpStep, setOtpStep] = useState(false);
  const [pendingSignup, setPendingSignup] = useState(null);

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

  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(''));

  const persistUserIdentity = (responseData, fallbackEmail = '') => {
    if (typeof window === 'undefined') {
      return '';
    }

    const userId = extractUserId(responseData);
    const email =
      responseData?.email ||
      responseData?.data?.email ||
      responseData?.user?.email ||
      responseData?.data?.user?.email ||
      fallbackEmail ||
      '';

    if (userId) {
      localStorage.setItem('userId', userId);
      localStorage.setItem('user_id', userId);
      localStorage.setItem('id', userId);
      localStorage.setItem('uid', userId);
    }

    if (userId || email) {
      let existingUser = {};
      try {
        existingUser = JSON.parse(localStorage.getItem('user') || '{}');
      } catch {
        existingUser = {};
      }

      const mergedUser = {
        ...existingUser,
        ...(userId ? { id: userId, userId } : {}),
        ...(email ? { email } : {}),
      };
      localStorage.setItem('user', JSON.stringify(mergedUser));
    }

    return userId;
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetOtpState = () => {
    setOtpStep(false);
    setPendingSignup(null);
    setOtpDigits(Array(OTP_LENGTH).fill(''));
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

  const callSigninApi = async (payload) => {
    const signinPaths = ['/auth/signin', '/auth/login', '/signin', '/login'];

    for (const path of signinPaths) {
      try {
        const response = await fetch(`${API_BASE_URL}${path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        let data = {};
        try {
          data = await response.json();
        } catch {
          data = {};
        }

        if (response.ok) {
          return data;
        }

        if (response.status !== 404) {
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

  const sendOtp = async (signupPayload) => {
    const otpResponse = await fetch('/api/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(signupPayload),
    });

    let otpData = {};
    try {
      otpData = await otpResponse.json();
    } catch {
      otpData = {};
    }

    if (!otpResponse.ok) {
      throw new Error(otpData?.message || 'Failed to send OTP. Please try again.');
    }

    return otpData;
  };

  const registerWithOtp = async ({ name, email, password, otp }) => {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, otp }),
    });

    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data?.message || 'OTP verification failed.');
    }

    return data;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isSignup) {
        if (!otpStep) {
          const signupPayload = {
            name: formData.fullName.trim(),
            email: formData.email.trim(),
            password: formData.password,
          };

          const data = await sendOtp(signupPayload);
          setPendingSignup(signupPayload);
          setOtpStep(true);
          setOtpDigits(Array(OTP_LENGTH).fill(''));
          setSuccess(data?.message || 'OTP sent successfully. Enter 6 digit code.');

          setTimeout(() => {
            otpRefs.current[0]?.focus();
          }, 0);
        } else {
          const otp = otpDigits.join('');

          if (otp.length !== OTP_LENGTH) {
            throw new Error('Please enter 6 digit OTP.');
          }

          const payload = {
            name: pendingSignup?.name || formData.fullName.trim(),
            email: pendingSignup?.email || formData.email.trim(),
            password: pendingSignup?.password || formData.password,
            otp,
          };

          const data = await registerWithOtp(payload);
          const freshUserId = persistUserIdentity(data, payload.email);
          setSuccess(data?.message || 'Registration successful.');
          resetOtpState();
          setFormData((prev) => ({
            ...prev,
            fullName: '',
            password: '',
          }));
          router.push(
            freshUserId
              ? `/Onboarding?userId=${encodeURIComponent(freshUserId)}`
              : '/Onboarding'
          );
        }
      } else {
        const payload = {
          email: formData.email.trim(),
          password: formData.password,
        };
        const data = await callSigninApi(payload);
        persistUserIdentity(data, payload.email);
        setSuccess(data?.message || 'Login successful.');
        router.push('/');
      }
    } catch (submitError) {
      setError(submitError.message || 'Something went wrong.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!pendingSignup) {
      setError('Please fill sign up details first.');
      return;
    }

    setFormLoading(true);
    setError('');
    setSuccess('');

    try {
      const data = await sendOtp(pendingSignup);
      setOtpDigits(Array(OTP_LENGTH).fill(''));
      setSuccess(data?.message || 'OTP resent successfully.');
      otpRefs.current[0]?.focus();
    } catch (resendError) {
      setError(resendError.message || 'Failed to resend OTP.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });

    if (digit && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, OTP_LENGTH);

    if (!pasted) {
      return;
    }

    const next = Array(OTP_LENGTH).fill('');
    pasted.split('').forEach((char, idx) => {
      next[idx] = char;
    });

    setOtpDigits(next);
    const nextFocusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
    otpRefs.current[nextFocusIndex]?.focus();
  };

  const goBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push('/');
  };

  const isOtpEntry = isSignup && otpStep;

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
              <h1 className={styles.title}>
                {isOtpEntry ? 'Verify OTP' : isSignup ? 'Create Account' : 'Welcome Back'}
              </h1>
              <p className={styles.subtitle}>
                {isOtpEntry
                  ? `Enter 6 digit code sent to ${pendingSignup?.email || formData.email}.`
                  : isSignup
                    ? 'Start your student journey today.'
                    : 'Sign in to your student account'}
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
            {isOtpEntry ? (
              <div className={styles.otpSection}>
                <div className={styles.otpInputs} onPaste={handleOtpPaste}>
                  {otpDigits.map((digit, index) => (
                    <input
                      key={`otp-${index}`}
                      ref={(element) => {
                        otpRefs.current[index] = element;
                      }}
                      className={styles.otpInput}
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={1}
                      value={digit}
                      onChange={(event) => handleOtpChange(index, event.target.value)}
                      onKeyDown={(event) => handleOtpKeyDown(index, event)}
                      aria-label={`OTP digit ${index + 1}`}
                    />
                  ))}
                </div>
                <div className={styles.otpActions}>
                  <button type="button" className={styles.linkBtn} onClick={handleResendOtp} disabled={formLoading}>
                    Resend OTP
                  </button>
                  <button
                    type="button"
                    className={styles.linkBtn}
                    onClick={() => {
                      setError('');
                      setSuccess('');
                      resetOtpState();
                    }}
                    disabled={formLoading}
                  >
                    Change Details
                  </button>
                </div>
              </div>
            ) : (
              <>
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
                    placeholder="Email Address"
                    required
                  />
                </label>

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
                    placeholder="Password"
                    required
                  />

                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </label>
              </>
            )}

            <button className={styles.primaryBtn} type="submit" disabled={formLoading}>
              {formLoading
                ? 'Please wait...'
                : isOtpEntry
                  ? 'Verify OTP'
                  : isSignup
                    ? 'Send OTP'
                    : 'Sign In'}
            </button>
          </form>

          <div className={styles.divider}>
            <span />
            <p>OR</p>
            <span />
          </div>

          <button type="button" className={styles.googleBtn} onClick={handleGoogleLogin} disabled={googleLoading || isOtpEntry}>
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
                resetOtpState();
              }}
            >
              {isSignup ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>
      </main>

      <footer className={styles.footer}>
        <p className={styles.footerCopy}>(c) 2024 SOL7 Student Marketplace. Built for students, by students.</p>
        <div className={styles.footerLinks}>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms-and-conditions">Terms of Service</a>
          <a href="/help-center">Student Safety</a>
        </div>
      </footer>
    </section>
  );
}
