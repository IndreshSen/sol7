import styles from "./StatsSection.module.css";

export default function StatsSection() {
    return (
        <section className={styles.stats}>
            <div className={styles.statItem}>
                <h3>15,420+</h3>
                <p>ACTIVE PLAYERS</p>
            </div>

            <div className={styles.statItem}>
                <h3>1,240</h3>
                <p>LIVE BATTLES</p>
            </div>

            <div className={styles.statItem}>
                <h3>42</h3>
                <p>TOP WIN STREAK</p>
            </div>
        </section>
    );
}