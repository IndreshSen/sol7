'use client';

import { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithPopup, signInWithRedirect } from 'firebase/auth';
import styles from './page.module.css';
import { auth, googleProvider } from '@/lib/firebase';
import { broadcastAuthChange, readLoggedInFromStorage } from '@/lib/authBroadcast';

const OTP_LENGTH = 6;

const extractToken = (responseData) => {
  const candidates = [
    responseData?.token,
    responseData?.access_token,
    responseData?.accessToken,
    responseData?.jwt,
    responseData?.data?.token,
    responseData?.data?.access_token,
  ];
  for (const value of candidates) {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      return String(value).trim();
    }
  }
  return '';
};

/** Best-effort user id from JWT payload (no verification). */
const userIdFromJwt = (token) => {
  if (!token || typeof token !== 'string') {
    return '';
  }
  const parts = token.split('.');
  if (parts.length < 2) {
    return '';
  }
  try {
    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    const payload = JSON.parse(atob(padded));
    const sub = payload.sub ?? payload.user_id ?? payload.userId ?? payload.id ?? payload.uid;
    if (sub !== undefined && sub !== null && String(sub).trim() !== '') {
      return String(sub).trim();
    }
  } catch {
    return '';
  }
  return '';
};

/** Merge `{ data: { ... } }` envelopes so tokens and ids are visible at top level. */
const normalizeAuthResponse = (raw) => {
  if (!raw || typeof raw !== 'object') {
    return raw;
  }
  const inner = raw.data ?? raw.payload ?? raw.result;
  if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
    return { ...raw, ...inner };
  }
  return raw;
};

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

  const token = extractToken(responseData);
  return userIdFromJwt(token);
};

export default function LoginPage() {
  const router = useRouter();
  const otpRefs = useRef([]);

  const [isSignup, setIsSignup] = useState(false);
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

  useEffect(() => {
    if (readLoggedInFromStorage()) {
      router.replace('/dashboard');
    }
  }, [router]);

  const persistUserIdentity = (
    responseData,
    fallbackEmail = '',
    fallbackName = ''
  ) => {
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

      const nameFromApi =
        responseData?.name ||
        responseData?.fullName ||
        responseData?.full_name ||
        responseData?.user?.name ||
        responseData?.data?.name ||
        responseData?.user?.fullName ||
        responseData?.data?.fullName ||
        (fallbackName ? String(fallbackName).trim() : '');

      const mergedUser = {
        ...existingUser,
        ...(userId ? { id: userId, userId } : {}),
        ...(email ? { email } : {}),
        ...(nameFromApi
          ? { name: String(nameFromApi).trim(), fullName: String(nameFromApi).trim() }
          : {}),
      };
      localStorage.setItem('user', JSON.stringify(mergedUser));
    }

    broadcastAuthChange();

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
      const credential = await signInWithPopup(auth, googleProvider);
      const u = credential?.user;
      if (u?.uid) {
        localStorage.setItem('userId', u.uid);
        localStorage.setItem('uid', u.uid);
        try {
          const prev = JSON.parse(localStorage.getItem('user') || '{}');
          localStorage.setItem(
            'user',
            JSON.stringify({
              ...prev,
              id: u.uid,
              userId: u.uid,
              email: u.email || prev.email || '',
              name: u.displayName || prev.name || '',
              displayName: u.displayName || prev.displayName || '',
              photoURL: u.photoURL || prev.photoURL || '',
            })
          );
        } catch {
          localStorage.setItem(
            'user',
            JSON.stringify({
              id: u.uid,
              userId: u.uid,
              email: u.email || '',
              name: u.displayName || '',
              displayName: u.displayName || '',
              photoURL: u.photoURL || '',
            })
          );
        }
      }
      broadcastAuthChange();
      setGoogleLoading(false);
      router.push('/dashboard');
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
    const response = await fetch('/api/login', {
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

    throw new Error(
      data?.error || data?.message || 'Request failed. Please check details and try again.'
    );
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
      throw new Error(
        otpData?.message ||
          otpData?.error ||
          otpData?.data?.message ||
          'Failed to send OTP. Please try again.'
      );
    }

    return otpData;
  };

  const registerWithOtp = async ({ name, email, password, otp, fullName }) => {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        fullName: fullName || name,
        email,
        password,
        otp,
      }),
    });

    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      throw new Error(
        data?.message ||
          data?.error ||
          data?.data?.message ||
          'OTP verification failed.'
      );
    }

    return normalizeAuthResponse(data);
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
            fullName: formData.fullName.trim(),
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
            fullName: pendingSignup?.fullName || formData.fullName.trim(),
            email: pendingSignup?.email || formData.email.trim(),
            password: pendingSignup?.password || formData.password,
            otp,
          };

          const data = await registerWithOtp(payload);
          const authToken = extractToken(data);
          if (authToken) {
            localStorage.setItem('token', authToken);
          }
          const freshUserId = persistUserIdentity(
            data,
            payload.email,
            payload.name || payload.fullName || ''
          );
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

        const authToken = extractToken(data);
        if (authToken) {
          localStorage.setItem('token', authToken);
        }

        persistUserIdentity(data, payload.email);
        
        if (data.rewarded) {
          alert(`You earned ${data.earnedCoins} SolCoins for your daily login streak!`);
        }
        
        setSuccess('Login successful.');
        
        if (data.isNewUser) {
          const onboardingId = extractUserId(data) || data.user?.id || '';
          router.push(
            onboardingId
              ? `/Onboarding?userId=${encodeURIComponent(onboardingId)}`
              : '/Onboarding'
          );
        } else {
          router.push('/dashboard');
        }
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

            <button
              className={styles.primaryBtn}
              type="submit"
              disabled={formLoading}
            >
              {formLoading
                ? 'Please wait...'
                : isOtpEntry
                  ? 'Verify OTP'
                  : isSignup
                    ? 'Create Account'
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

          <div className={styles.switchText}>
            <span className={styles.switchPrompt}>
              {isSignup ? 'Already have an account?' : "Don't have an account?"}
            </span>{' '}
            <button
              type="button"
              className={styles.switchBtn}
              onClick={() => {
                // Switch mode
                setIsSignup((prev) => !prev);

                // Reset all states
                setError('');
                setSuccess('');
                setFormLoading(false);
                setGoogleLoading(false);
                setShowPassword(false);

                // Reset OTP state
                resetOtpState();

                // Clear form
                setFormData({
                  fullName: '',
                  email: '',
                  password: '',
                });
              }}
            >
              {isSignup ? 'Sign In' : 'Sign Up'}
            </button>
          </div>
        </div>
      </main>


    </section>
  );
}
