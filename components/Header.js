"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { onAuthStateChanged } from 'firebase/auth';
import styles from './Header.module.css';
import PlayStoreIcon from './PlayStoreIcon';
import {
  readLoggedInFromStorage,
  computeHeaderProfile,
} from '@/lib/authBroadcast';
import { auth } from '@/lib/firebase';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profile, setProfile] = useState({
    displayName: 'Profile',
    avatarSrc: '',
  });

  useEffect(() => {
    const syncAll = () => {
      setIsLoggedIn(readLoggedInFromStorage());
      setProfile(computeHeaderProfile(auth?.currentUser ?? null));
    };

    syncAll();

    const unsubAuth =
      auth &&
      onAuthStateChanged(auth, (user) => {
        setIsLoggedIn(readLoggedInFromStorage());
        setProfile(computeHeaderProfile(user));
      });

    window.addEventListener('storage', syncAll);
    window.addEventListener('sol7-auth-change', syncAll);
    window.addEventListener('focus', syncAll);
    return () => {
      unsubAuth?.();
      window.removeEventListener('storage', syncAll);
      window.removeEventListener('sol7-auth-change', syncAll);
      window.removeEventListener('focus', syncAll);
    };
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
            href={isLoggedIn ? '/profile' : '/login'}
            className={isLoggedIn ? styles.profileChip : styles.loginbtn}
            onClick={() => setMenuOpen(false)}
            title={isLoggedIn ? profile.displayName : 'Sign in'}
          >
            {isLoggedIn ? (
              <>
                <span className={styles.profileAvatarWrap}>
                  <img
                    src={
                      profile.avatarSrc ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.displayName)}&background=3A86FF&color=fff&size=64`
                    }
                    alt=""
                    className={styles.profileAvatar}
                    width={32}
                    height={32}
                  />
                </span>
                <span className={styles.profileName}>{profile.displayName}</span>
              </>
            ) : (
              'Login'
            )}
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
