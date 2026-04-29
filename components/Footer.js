import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';
import PlayStoreIcon from './PlayStoreIcon';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Image
                src="/sol7/logo_sol7.webp"
                alt="SOL7"
                width={136}
                height={136}
                className={styles.logoImage}
              />
            </div>
            <p className={styles.tagline}>
              India ka apna EdTech platform — <span className="highlight-doubt-solve">doubt solve</span> karo, instantly!
            </p>

            <div className={styles.socialLinks}>
              <a href="https://www.instagram.com/sol7_official/" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="https://www.facebook.com/people/Sol7/61563132344566/" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </a>
              <a href="https://www.youtube.com/@Sol7_Official" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.582 6.186a2.675 2.675 0 00-1.884-1.884C18.032 3.86 12 3.86 12 3.86s-6.032 0-7.698.442a2.675 2.675 0 00-1.884 1.884C1.976 7.852 1.976 12 1.976 12s0 4.148.442 5.814a2.675 2.675 0 001.884 1.884C6.032 20.14 12 20.14 12 20.14s6.032 0 7.698-.442a2.675 2.675 0 001.884-1.884C22.024 16.148 22.024 12 22.024 12s0-4.148-.442-5.814zM10 15.464V8.536L15.818 12 10 15.464z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>Quick Links</h4>
            <Link href="/community" className={styles.link}>Community</Link>
            <Link href="/teachers" className={styles.link}>Find Teachers</Link>
            <Link href="/about" className={styles.link}>About Us</Link>
          </div>

          {/* Support */}
          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>Support</h4>
            <Link href="/help-center" className={styles.link}>Help Center</Link>
            <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
            <Link href="/delete-account" className={styles.link}>Delete Account</Link>
            <Link href="/terms-and-conditions" className={styles.link}>Terms &amp; Conditions</Link>
            <a href="mailto:sol7youofficial@gmail.com." className={styles.link}>sol7youofficial@gmail.com</a>
          </div>

          {/* Download */}
          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>Download App</h4>
            <p className={styles.downloadText}>Get Sol7 on your phone for the best experience.</p>
            <a
              href="https://play.google.com/store/apps/details?id=com.sol7app&hl=en-US&ah=MOOy4RLOyhYN9JJfzQR8Uzq8HYI&pli=1"
              className={styles.downloadBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <PlayStoreIcon width={18} height={18} /> Get App
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Sol7. All rights reserved.</p>
          <p className={styles.madeWith}>Made with ❤️ for Indian Students</p>
        </div>
      </div>
    </footer>
  );
}
