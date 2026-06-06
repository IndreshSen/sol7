"use client";

import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroIcon}>⚔️</div>

      <p className={styles.heroTag}>
        REAL-TIME 1V1 QUIZ CLASH
      </p>

      <h1 className={styles.heroTitle}>
        CONQUER THE
        <span> QUIZ ARENA</span>
      </h1>

      <p className={styles.heroDesc}>
        Challenge skilled opponents, answer questions faster,
        build powerful win streaks, and dominate the Sol War arena.
        Every battle is a chance to earn rewards and climb the ranks.
      </p>


    </section>
  );
}