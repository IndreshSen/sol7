import styles from "./HeroSection.module.css";

export default function HeroSection() {
    return (
        <section className={styles.hero}>
            <div className={styles.heroOverlay}></div>

            <div className={styles.heroContent}>
                <div className={styles.heroTop}>
                    <span className={styles.badge}>
                        Sol War
                    </span>

                    <span className={styles.online}>
                        <span className={styles.dot}></span>
                        2.4k Warriors Online
                    </span>
                </div>

                <h1>Battle Lobby</h1>

                <p>
                    Prepare for high-speed intellectual combat.
                    Match against players worldwide and climb
                    the leaderboard.
                </p>
            </div>
        </section>
    );
}