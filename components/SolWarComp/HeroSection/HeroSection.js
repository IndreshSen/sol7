import styles from "./HeroSection.module.css";

export default function HeroSection() {
    return (
        <section className={styles.hero}>
            <div className={styles.heroIcon}>⚔️</div>

            <p className={styles.heroTag}>REAL-TIME 1V1 QUIZ CLASH</p>

            <h1 className={styles.heroTitle}>
                CONQUER THE
                <span> QUIZ ARENA</span>
            </h1>

            <p className={styles.heroDesc}>
                Clash with players, answer fast, secure correct streaks and
                claim the total coin pot.
            </p>

            <div className={styles.heroBtns}>
                <button className={styles.primaryBtn}>START BATTLING</button>
                <button className={styles.secondaryBtn}>
                    VIEW LEADERBOARDS
                </button>
            </div>
        </section>
    );
}