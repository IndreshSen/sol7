import styles from "./LeaderboardCard.module.css";

export default function LeaderboardCard() {
    return (
        <div className={styles.leaderboardCard}>
            <h3 className={styles.title}>
                LEADERBOARD RANK
            </h3>

            <div className={styles.rankDetailsRow}>
                <div className={styles.rankCircle}>
                    III
                </div>

                <div className={styles.rankInfo}>
                    <h4>#124</h4>

                    <p>
                        Lumina Tier
                        <br />
                        III
                    </p>
                </div>
            </div>

            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <h5>2.4K</h5>
                    <span>POINTS</span>
                </div>

                <div className={styles.statItem}>
                    <h5>78%</h5>
                    <span>WIN RATE</span>
                </div>

                <div className={styles.statItem}>
                    <h5>124</h5>
                    <span>GLOBAL</span>
                </div>
            </div>

            <button className={styles.viewRankingsBtn}>
                View All Rankings
            </button>
        </div>
    );
}