'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import styles from './page.module.css';

function ExamSelectionForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedExam, setSelectedExam] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const getStoredUserId = () => {
    const queryUserId = String(searchParams.get('userId') || '').trim();
    if (queryUserId) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('userId', queryUserId);
        localStorage.setItem('user_id', queryUserId);
        localStorage.setItem('id', queryUserId);
        localStorage.setItem('uid', queryUserId);
      }
      return queryUserId;
    }

    if (typeof window === 'undefined') {
      return '';
    }

    const directKeys = ['userId', 'user_id', 'uid', 'id'];
    for (const key of directKeys) {
      const value = localStorage.getItem(key);
      if (value) {
        return value;
      }
    }

    const userRaw = localStorage.getItem('user');
    if (userRaw) {
      try {
        const parsedUser = JSON.parse(userRaw);
        return String(parsedUser?.id || parsedUser?.userId || parsedUser?.user_id || '');
      } catch {
        return '';
      }
    }

    return '';
  };

  const handleStart = async () => {

    if (!selectedExam) {
      setError('Please select an exam first.');
      setSuccess('');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const userId = getStoredUserId();
      if (!userId) {
        throw new Error('userId not found. Please login again.');
      }

      const payload = {
        userId,
        class: selectedExam,
        subjects: '',
        targetExam: selectedExam,
      };

      const response = await fetch('/api/onboarding', {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify(payload),
      });

      let data = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data?.message || 'Failed to save onboarding.'
        );
      }

      setSuccess(
        data?.message || 'Onboarding saved successfully.'
      );
      router.push('/community');

    } catch (requestError) {

      setError(
        requestError.message || 'Something went wrong.'
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <section className={styles.wrapper}>

      <div className={styles.card}>

        <div className={styles.iconCircle}>
          <div className={styles.iconInner}>
            <div className={styles.iconDot}></div>
          </div>
        </div>

        <h1 className={styles.title}>
          What are you preparing for?
        </h1>

        <p className={styles.subtitle}>
          We will customize your experience based on your choice.
        </p>

        <div className={styles.options}>

          <button
            type="button"
            className={`${styles.optionBtn} ${
              selectedExam === 'NEET'
                ? styles.active
                : ''
            }`}
            onClick={() => setSelectedExam('NEET')}
          >
            NEET
          </button>

          <button
            type="button"
            className={`${styles.optionBtn} ${
              selectedExam === 'JEE'
                ? styles.active
                : ''
            }`}
            onClick={() => setSelectedExam('JEE')}
          >
            JEE
          </button>

        </div>

        <button
          type="button"
          className={styles.startBtn}
          onClick={handleStart}
          disabled={loading}
        >
          {loading
            ? 'PLEASE WAIT...'
            : 'GET STARTED'}
        </button>

        {error ? (
          <p className={styles.errorText}>
            {error}
          </p>
        ) : null}

        {success ? (
          <p className={styles.successText}>
            {success}
          </p>
        ) : null}

      </div>

    </section>
  );
}

export default function ExamSelectionPage() {
  return (
    <Suspense fallback={
      <section className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.iconCircle}>
            <div className={styles.iconInner}>
              <div className={styles.iconDot}></div>
            </div>
          </div>
          <h1 className={styles.title}>Loading...</h1>
        </div>
      </section>
    }>
      <ExamSelectionForm />
    </Suspense>
  );
}
