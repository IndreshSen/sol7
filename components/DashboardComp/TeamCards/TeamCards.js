import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./TeamCards.module.css";

export default function TeamCards() {
    return (
        <div className={styles.leftPanel}>
            <h3>FIND TEAM</h3>

            <Link href="/solwar" className={styles.gameCard}>
                <h4>Sol War</h4>
                <p>Lumina Velocity Arena</p>

                <div className={styles.tagRow}>
                    <span className={styles.tagNeutral}>4v4</span>
                    <ArrowRight size={18} className={styles.arrow} />
                </div>
            </Link>

            <Link
                href="/battleground"
                className={`${styles.gameCard} ${styles.active}`}
            >
                <h4 className={styles.textAccent}>Battleground</h4>

                <p>The Shattered Frontier</p>

                <div className={styles.tagRow}>
                    <span className={styles.tagAccent}>Massive</span>
                    <ArrowRight size={18} className={styles.arrow} />
                </div>
            </Link>
        </div>
    );
}