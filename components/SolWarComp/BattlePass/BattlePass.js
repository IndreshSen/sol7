import styles from "./BattlePass.module.css";

export default function BattlePass() {
  return (
    <section className={styles.battlePass}>
      <div className={styles.passContent}>
        <span className={styles.passTag}>
          SEASON 09 BENEFITS
        </span>

        <h2>GENESIS BATTLE PASS</h2>

        <p>
          Unlock premium rewards, frames, badges and
          seasonal bonuses.
        </p>

        <div className={styles.progressContainer}>
          <div className={styles.progress}>
            <div className={styles.progressFill}></div>
          </div>

          <span className={styles.progressPercent}>
            65%
          </span>
        </div>
      </div>
    </section>
  );
}