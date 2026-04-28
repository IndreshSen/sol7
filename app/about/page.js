import styles from './page.module.css';

export const metadata = {
  title: 'About Sol7 — Our Mission & Story',
  description: 'Sol7 is India\'s fastest growing EdTech platform built by students, for students. Our mission is to make quality education accessible to every Indian student.',
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.badge}>🇮🇳 Made in India</span>
          <h1 className={styles.heroTitle}>Har Student Ka <span className="highlight-doubt-solve">Doubt Solve</span> Hona Chahiye</h1>
          <p className={styles.heroDesc}>
            Sol7 ek EdTech platform hai jo students ko instantly expert teachers se connect karta hai. Chahe JEE ho, NEET ho, ya Board exams — har doubt ka solution milega.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.missionGrid}>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>🎯</div>
              <h3>Our Mission</h3>
              <p>Quality education ko accessible banana — har student ke liye, har jagah, har waqt. Financial background ya location se koi fark nahi padna chahiye.</p>
            </div>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>💡</div>
              <h3>Our Vision</h3>
              <p>India ka sabse trusted aur fastest EdTech platform banana jahan students freely apne doubts solve kar sakein aur teachers ko bhi empower kiya jaye.</p>
            </div>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>❤️</div>
              <h3>Our Values</h3>
              <p>Transparency, accessibility, aur community. Hum believe karte hain ki education collaborative honi chahiye — students helping students.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Sol7 */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Sol7 Kyun Banaya?</h2>
          <div className={styles.storyContent}>
            <p>
              Hum jaante hain ki Indian students ke liye coaching ke baad bhi bahut saare doubts rehte hain. Raat ko 11 baje jab Physics ka doubt aaye, toh kisse poochein? Coaching ke WhatsApp group mein koi reply nahi karta. YouTube pe search karte karte thak jaate hain.
            </p>
            <p>
              <strong>Sol7 isi problem ka solution hai.</strong> Yahan aap apna doubt post karo — community se answer aaye, ya agar complex doubt hai toh directly expert teacher se chat ya video call karo. Simple, fast, aur affordable.
            </p>
            <p>
              Humne <strong>SolCoins</strong> system banaya hai taaki active students ko reward milein. Doubts post karo, answers do, daily login karo — SolCoins kamao aur free sessions ke liye use karo.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <span className={styles.statNum}>5,000+</span>
              <span className={styles.statLabel}>Doubts Solved</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>50+</span>
              <span className={styles.statLabel}>Expert Teachers</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>10,000+</span>
              <span className={styles.statLabel}>Students</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>6</span>
              <span className={styles.statLabel}>Subjects Covered</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2>Join the Sol7 Community</h2>
          <p>Thousands of students already trust Sol7 for their doubt solving needs</p>
          <a href="https://play.google.com/store/apps/details?id=com.sol7app&hl=en-US&ah=MOOy4RLOyhYN9JJfzQR8Uzq8HYI&pli=1" className={styles.ctaBtn}>Download Sol7 Free 🚀</a>
        </div>
      </section>
    </div>
  );
}
