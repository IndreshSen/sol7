import styles from './page.module.css';
import Link from 'next/link';
import Image from 'next/image';
import PlayStoreIcon from '../components/PlayStoreIcon';

export default function HomePage() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroGlow1} />
          <div className={styles.heroGlow2} />
        </div>
        <div className={styles.heroArtwork} aria-hidden="true">
          <Image
            src="/treebg.webp"
            alt=""
            width={512}
            height={512}
            priority
            className={styles.heroImage}
          />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>🚀 India&apos;s Fastest Growing EdTech</span>
          <h1 className={styles.heroTitle}>
            <span className={styles.heroTyping}>
              <span className={styles.heroHighlight}>Doubt Solve</span> Karo, Instantly!
            </span>
          </h1>
          <p className={styles.heroDesc}>
            Expert teachers se connect karo, community mein doubts post karo, aur apne exams ace karo. JEE, NEET, Boards — sab ke liye.
          </p>
          <div className={styles.heroCta}>
            <a href="https://play.google.com/store/apps/details?id=com.sol7app&hl=en-US&ah=MOOy4RLOyhYN9JJfzQR8Uzq8HYI&pli=1" className={styles.heroBtn}>
              <PlayStoreIcon width={20} height={20} /> Get it on Google Play
            </a>
            <Link href="/community" className={styles.heroSecondary}>
              Browse Doubts →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className={styles.stats}>
        <div className={styles.statsInner}>
          <div className={styles.statItem}>
            <span className={styles.statNum}>5000+</span>
            <span className={styles.statLabel}>Doubts Solved</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>50+</span>
            <span className={styles.statLabel}>Expert Teachers</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>10,000+</span>
            <span className={styles.statLabel}>Students Helped</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>4.8★</span>
            <span className={styles.statLabel}>Average Rating</span>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className={styles.features}>
        <div className={styles.featuresInner}>
          <h2 className={styles.sectionTitle}>Kyun Choose Karein Sol7?</h2>
          <p className={styles.sectionDesc}>Har feature students ke liye specifically design kiya gaya hai</p>

          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon} aria-hidden="true">
                <svg className={styles.featureIconGlyph} width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              </div>
              <h3 className={styles.featureTitle}>Instant Doubt Solving</h3>
              <p className={styles.featureDesc}>Real-time chat aur video call se apne doubts turant solve karo. Koi waiting time nahi.</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon} aria-hidden="true">
                <svg className={styles.featureIconGlyph} width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <h3 className={styles.featureTitle}>Community Feed</h3>
              <p className={styles.featureDesc}>Reddit-style community mein doubts post karo aur doosre students se answers paao.</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon} aria-hidden="true">
                <svg className={styles.featureIconGlyph} width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </div>
              <h3 className={styles.featureTitle}>Expert Teachers</h3>
              <p className={styles.featureDesc}>IIT, NIT, AIIMS alumni teachers se padho. Verified profiles aur genuine reviews.</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon} aria-hidden="true">
                <svg className={styles.featureIconGlyph} width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v12"/><path d="M14.5 9a2.5 2.5 0 0 0-5 0c0 1.5 5 1.5 5 3a2.5 2.5 0 0 1-5 0"/></svg>
              </div>
              <h3 className={styles.featureTitle}>SolCoins Rewards</h3>
              <p className={styles.featureDesc}>Doubts solve karke, answers deke SolCoins kamao. Free sessions ke liye redeem karo.</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon} aria-hidden="true">
                <svg className={styles.featureIconGlyph} width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
              </div>
              <h3 className={styles.featureTitle}>Video Calls</h3>
              <p className={styles.featureDesc}>Complex doubts ke liye teacher se direct video call karo. Whiteboard support available.</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon} aria-hidden="true">
                <svg className={styles.featureIconGlyph} width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              </div>
              <h3 className={styles.featureTitle}>All Subjects</h3>
              <p className={styles.featureDesc}>Physics, Chemistry, Maths, Biology — Class 9 se JEE/NEET tak sab cover.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className={styles.howItWorks}>
        <div className={styles.howInner}>
          <h2 className={styles.sectionTitle}>Kaise Kaam Karta Hai?</h2>
          <p className={styles.sectionDesc}>Sirf 3 simple steps mein apna <span className="highlight-doubt-solve">doubt solve</span> karo</p>

          <div className={styles.steps}>
            <div className={styles.step}>
              <div className={styles.stepNum}>1</div>
              <h3 className={styles.stepTitle}>Doubt Post Karo</h3>
              <p className={styles.stepDesc}>Apna question type karo ya photo upload karo. Class aur subject select karo.</p>
            </div>
            <div className={styles.stepLine} />
            <div className={styles.step}>
              <div className={styles.stepNum}>2</div>
              <h3 className={styles.stepTitle}>Teacher Choose Karo</h3>
              <p className={styles.stepDesc}>Available teachers ki list se apna favourite teacher select karo.</p>
            </div>
            <div className={styles.stepLine} />
            <div className={styles.step}>
              <div className={styles.stepNum}>3</div>
              <h3 className={styles.stepTitle}><span className="highlight-doubt-solve">Doubt Solve</span>!</h3>
              <p className={styles.stepDesc}>Chat ya video call se real-time mein <span className="highlight-doubt-solve">doubt solve</span> karo. Easy!</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Ready to Ace Your Exams?</h2>
          <p className={styles.ctaDesc}>Join thousands of students who are already solving doubts on Sol7</p>
          <a href="https://play.google.com/store/apps/details?id=com.sol7app&hl=en-US&ah=MOOy4RLOyhYN9JJfzQR8Uzq8HYI&pli=1" className={styles.ctaBtn}>
            <PlayStoreIcon width={20} height={20} /> Get it on Google Play
          </a>
        </div>
      </section>
    </>
  );
}
