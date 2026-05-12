'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function EditProfilePage() {
  const [name, setName] = useState('King');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      alert('Profile Updated Successfully');
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.leftHeader}>
          <button className={styles.backBtn} type="button">
            {'<-'}
          </button>
          <h2 className={styles.logo}>SOL7</h2>
        </div>

        <nav className={styles.nav}>
          <button className={styles.activeNav} type="button">
            Edit Profile
          </button>
          <button className={styles.navBtn} type="button">
            Help
          </button>
        </nav>

        <div className={styles.rightHeader}>
          <button className={styles.notifyBtn} type="button">
            Bell
          </button>
          <div className={styles.avatar}>K</div>
        </div>
      </header>

      <div className={styles.card}>
        <h1 className={styles.title}>Edit Profile</h1>

        <p className={styles.subtitle}>
          Keep your academic identity updated across the SOL7 network.
        </p>

        <div className={styles.profileSection}>
          <div className={styles.profileCircle}>
            <div className={styles.cameraIcon}>Camera</div>
          </div>

          <button className={styles.editPhotoBtn} type="button">
            Edit
          </button>

          <p className={styles.photoText}>Tap to change photo</p>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Full Name</label>

          <div className={styles.inputWrap}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={styles.input}
            />

            <span className={styles.inputIcon}>User</span>
          </div>
        </div>

        <button className={styles.saveBtn} onClick={handleSave} disabled={loading} type="button">
          {loading ? 'PLEASE WAIT...' : 'Save Changes'}
        </button>
      </div>

    </section>
  );
}
