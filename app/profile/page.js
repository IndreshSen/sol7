'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import styles from './page.module.css';
import Footer from '@/components/Footer';
import Header from '@/components/Header';


// SVG Icons as components for cleaner markup
const Icons = {
  Dashboard: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.navIcon}>
      <rect x="3" y="3" width="7" height="7"></rect>
      <rect x="14" y="3" width="7" height="7"></rect>
      <rect x="14" y="14" width="7" height="7"></rect>
      <rect x="3" y="14" width="7" height="7"></rect>
    </svg>
  ),
  Store: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.navIcon}>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  ),
  Message: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.navIcon}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
  ),
  Heart: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.navIcon}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
  ),
  Settings: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.navIcon}>
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
  ),
  Help: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.navIcon}>
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
      <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
  ),
  SignOut: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.navIcon}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
  ),
  Bell: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  ),
  Cart: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
  ),
  Coin: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M12 8v8"></path>
      <path d="M10 10c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2"></path>
    </svg>
  ),
  Plus: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  ),
  Edit: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
  ),
  Camera: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
      <circle cx="12" cy="13" r="4"></circle>
    </svg>
  ),
  FileText: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
  )
};

export default function ProfilePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Posts');
  const [logoutLoading, setLogoutLoading] = useState(false);

  const handleLogout = async () => {
    setLogoutLoading(true);
    try {
      if (auth) {
        await signOut(auth).catch(() => { });
      }
      const keysToRemove = ['user', 'userId', 'user_id', 'id', 'uid'];
      keysToRemove.forEach(key => localStorage.removeItem(key));
      window.dispatchEvent(new Event('storage'));
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setLogoutLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className={styles.layout}>
        {/* SIDEBAR */}
        <aside className={styles.sidebar}>

          <div className={styles.sidebarBottom}>
            {/* <div className={styles.userMini}> */}
            {/* <img src="https://ui-avatars.com/api/?name=Alex&background=101827&color=fff" alt="Alex" className={styles.userMiniAvatar} /> */}
            {/* <div className={styles.userMiniInfo}>
                <span className={styles.userMiniName}>Alex</span>
                <span className={styles.userMiniStatus}>Verified Student</span>
              </div> */}
            {/* </div> */}

            <Link href="/help-center" className={styles.navItem}>
              <Icons.Help /> Help Center
            </Link>
            <button className={styles.navItem} onClick={handleLogout} style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}>
              <Icons.SignOut /> {logoutLoading ? 'Signing out...' : 'Sign Out'}
            </button>
          </div>
        </aside >

        {/* MAIN CONTENT */}
        < main className={styles.mainContent} >
          {/* TOP HEADER */}
          {/* <header className={styles.topHeader}>
          <h1 className={styles.headerTitle}>Student Profile</h1>
          
          <div className={styles.headerActions}>
            <nav className={styles.headerLinks}>
              <Link href="/marketplace" className={styles.headerLink}>Marketplace</Link>
              <Link href="/textbooks" className={styles.headerLink}>Textbooks</Link>
              <Link href="/services" className={styles.headerLink}>Services</Link>
              <Link href="/community" className={styles.headerLink}>Community</Link>
            </nav>
            
            <div className={styles.headerIcons}>
              <button className={styles.iconBtn} aria-label="Notifications">
                <Icons.Bell />
              </button>
              <button className={styles.iconBtn} aria-label="Cart">
                <Icons.Cart />
              </button>
              <button className={styles.listItemBtn}>
                List Item
              </button>
            </div>
          </div>
        </header> */}

          {/* DASHBOARD AREA */}
          <div className={styles.dashboardArea}>

            {/* TOP CARDS ROW */}
            <div className={styles.topCards}>
              {/* PROFILE CARD */}
              <div className={`${styles.card} ${styles.profileCard}`}>
                <div className={styles.avatarWrap}>
                  <img src="https://ui-avatars.com/api/?name=King&background=040817&color=fff&size=200" alt="King" className={styles.avatarImg} />
                  <button className={styles.cameraBtn} aria-label="Change photo">
                    <Icons.Camera />
                  </button>
                </div>
                <h2 className={styles.profileName}>King</h2>
                <p className={styles.profileEmail}>thefuninstitute1@gmail.com</p>

                <div className={styles.profileActions}>
                  <button className={styles.actionBtn}>
                    <Icons.Edit /> Edit Profile
                  </button>
                  <button className={`${styles.actionBtn} ${styles.primaryBtn}`}>
                    Become a Teacher
                  </button>
                </div>
              </div>

              {/* STATS CARD */}
              <div className={`${styles.card} ${styles.statsCard}`}>
                <div className={styles.statsGrid}>
                  <div className={styles.statBox}>
                    <span className={styles.statNumber}>0</span>
                    <span className={styles.statLabel}>POSTS</span>
                  </div>
                  <div className={styles.statBox}>
                    <span className={styles.statNumber}>0</span>
                    <span className={styles.statLabel}>REPLIES</span>
                  </div>
                  <div className={styles.statBox}>
                    <span className={styles.statNumber}>0</span>
                    <span className={styles.statLabel}>UPVOTED</span>
                  </div>
                  <div className={`${styles.statBox} ${styles.highlight}`}>
                    <span className={styles.statNumber}>5</span>
                    <span className={styles.statLabel}>EARNED</span>
                  </div>
                </div>
              </div>
            </div>

            {/* WALLET BANNER */}
            <div className={styles.walletBanner}>
              <div className={styles.walletLeft}>
                <div className={styles.walletIconWrap}>
                  <Icons.Coin />
                </div>
                <div className={styles.walletInfo}>
                  <span className={styles.walletLabel}>SolCoin Balance</span>
                  <span className={styles.walletAmount}>0</span>
                </div>
              </div>

              <button className={styles.buyCoinsBtn}>
                <Icons.Plus /> Buy Coins
              </button>
            </div>

            {/* TABS CONTAINER */}
            <div className={styles.tabsContainer}>
              <div className={styles.tabsHeader}>
                {['Posts', 'Replies', 'Upvoted', 'Saved'].map(tab => (
                  <button
                    key={tab}
                    className={`${styles.tabBtn} ${activeTab === tab ? styles.active : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className={styles.tabContent}>
                <div className={styles.emptyStateIcon}>
                  <Icons.FileText />
                </div>
                <h3 className={styles.emptyStateTitle}>No posts yet</h3>
                <p className={styles.emptyStateSubtitle}>Share your first academic insight or listing</p>
              </div>
            </div>

          </div>

        </main >
      </div >
      <Footer />
    </>
  );
}
