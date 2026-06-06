"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import styles from './Header.module.css';
import PlayStoreIcon from './PlayStoreIcon';
import {
  readLoggedInFromStorage,
  computeHeaderProfile,
  clearAuthCookies,
  broadcastAuthChange,
} from '@/lib/authBroadcast';
import { auth } from '@/lib/firebase';

const getInitials = (name) => {
  if (!name) return "";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
};

export default function Header() {
  const router = useRouter();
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

  const handleLogout = async () => {
    try {
      if (auth) {
        await signOut(auth).catch(() => {});
      }
      const keysToRemove = ["user", "userId", "user_id", "id", "uid", "token"];
      keysToRemove.forEach((key) => localStorage.removeItem(key));
      clearAuthCookies();
      broadcastAuthChange();
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.leftSection}>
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
        </div>

        {/* Navigation Overlay */}
        {menuOpen && <div className={styles.navOverlay} onClick={() => setMenuOpen(false)} />}

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          <div className={styles.mobileNavHeader}>
            <span className={styles.mobileNavTitle}>Menu</span>
            <button className={styles.closeMenuBtn} onClick={() => setMenuOpen(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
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
            className={isLoggedIn ? styles.profileAvatarButton : styles.loginbtn}
            onClick={() => setMenuOpen(false)}
            title={isLoggedIn ? profile.displayName : 'Sign in'}
          >
            {isLoggedIn ? (
              profile.avatarSrc && !profile.avatarSrc.includes('ui-avatars.com') ? (
                <span className={styles.profileAvatarWrap}>
                  <img
                    src={profile.avatarSrc}
                    alt=""
                    className={styles.profileAvatar}
                    width={40}
                    height={40}
                  />
                </span>
              ) : (
                <span className={styles.profileInitialsCircle}>
                  {getInitials(profile.displayName)}
                </span>
              )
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
