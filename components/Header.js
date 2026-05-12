"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';
import PlayStoreIcon from './PlayStoreIcon';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const syncLoginState = () => {
      if (typeof window === 'undefined') {
        return;
      }

      const keys = ['userId', 'user_id', 'uid', 'id'];
      const hasDirectId = keys.some((key) => {
        const value = localStorage.getItem(key);
        return Boolean(value && value.trim());
      });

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

      setIsLoggedIn(hasDirectId || hasUserObjectId);
    };

    syncLoginState();
    window.addEventListener('storage', syncLoginState);
    return () => window.removeEventListener('storage', syncLoginState);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
          <Image
            src="/sol7/logo_sol7.webp"
            alt="SOL7"
            width={64}
            height={64}
            priority
            className={styles.logoImage}
          />
        </Link>

        {/* Sidebar overlay */}
        {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} />}

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          <Link href="/" className={styles.navLink} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/community" className={styles.navLink} onClick={() => setMenuOpen(false)}>Community</Link>
          <Link href="/teachers" className={styles.navLink} onClick={() => setMenuOpen(false)}>Teachers</Link>
          <Link href="/about" className={styles.navLink} onClick={() => setMenuOpen(false)}>About Us</Link>
         
        </nav>

        <div className={styles.actions}>
          <a
            href="https://play.google.com/store/apps/details?id=com.sol7app&hl=en-US&ah=MOOy4RLOyhYN9JJfzQR8Uzq8HYI&pli=1"
            className={styles.downloadBtn}
            target="_blank"
            rel="noopener noreferrer"
          >
            <PlayStoreIcon width={18} height={18} /> Get App
          </a>
          <Link
            href={isLoggedIn ? "/profile" : "/login"}
            className={styles.loginbtn}
            onClick={() => setMenuOpen(false)}
          >
            {isLoggedIn ? 'Profile' : 'Login'}
          </Link>

          <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={menuOpen ? "M18 6L6 18M6 6l12 12" : "M3 12h18M3 6h18M3 18h18"} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
