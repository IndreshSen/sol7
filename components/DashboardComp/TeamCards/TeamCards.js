import Link from "next/link";
import styles from "./TeamCards.module.css";

export default function TeamCards() {
    return (
        <div className={styles.leftPanel}>
            <h3>JOIN SOL WAR</h3>

            <div className={styles.cardsRowWrapper}>
                <Link href="/solwar" className={styles.gameCard}>
                    <div className={styles.cardContent}>
                        <h4>Sol War</h4>
                        <span className={styles.tagNeutral}>1V1</span>
                    </div>
                </Link>

                <Link
                    href="/sol-sat"
                    className={`${styles.gameCard} ${styles.active}`}
                >
                    <div className={styles.cardContent}>
                        <h4 className={styles.textAccent}>SALSAT</h4>
                        <span className={styles.tagAccent}>
                            TARGET EXAM
                        </span>
                    </div>
                </Link>
            </div>
        </div>
    );
}