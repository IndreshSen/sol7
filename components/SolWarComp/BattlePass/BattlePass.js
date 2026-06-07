import styles from "./BattlePass.module.css";

export default function BattlePass() {
  return (
    <section className={styles.solPass}>

      <div className={styles.header}>
        <div>
          <span className={styles.season}>
            SOL7 UPDATE
          </span>

          <h2 className={styles.title}>
            COMING SOON
          </h2>
        </div>

        <span className={styles.badge}>
          UPCOMING
        </span>
      </div>

      <p className={styles.desc}>
        Exciting new features are currently under development.
        Stay tuned for powerful tools, challenges, AI assistance,
        leaderboards and much more.
      </p>

      <div className={styles.benefitGrid}>

        <div className={styles.benefitCard}>
          <h4>🤖 AI Mentor</h4>
          <p>Personalized study guidance</p>
        </div>

        <div className={styles.benefitCard}>
          <h4>🏆 AIR Predictor</h4>
          <p>Estimate your rank performance</p>
        </div>

        <div className={styles.benefitCard}>
          <h4>📚 Smart Revision</h4>
          <p>Adaptive revision planner</p>
        </div>

        <div className={styles.benefitCard}>
          <h4>🎯 Live Challenges</h4>
          <p>Compete with students nationwide</p>
        </div>

      </div>

      <div className={styles.comingSoonBanner}>
        🚀 LAUNCHING SOON ON SOL7
      </div>

    </section>
  );
}