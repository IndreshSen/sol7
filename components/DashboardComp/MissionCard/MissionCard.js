import { Trophy } from "lucide-react";
import styles from "./MissionCard.module.css";

export default function MissionCard() {
    return (
        <div className={styles.missionCard}>
            <h3 className={styles.missionTitle}>
                DAILY MISSIONS
                <Trophy size={18} />
            </h3>

            <div className={styles.mission}>
                <span>Win 3 Sol Wars</span>
                <span>1/3</span>
            </div>

            <div className={styles.progress}>
                <div className={styles.fill}></div>
            </div>

            <div className={styles.mission}>
                <span>Solve 10 Chemistry Doubts</span>
                <span>7/10</span>
            </div>

            <div className={styles.progress}>
                <div
                    className={`${styles.fill} ${styles.fillLarge}`}
                ></div>
            </div>

            <div className={styles.reward}>
                +250 XP REWARD
            </div>
        </div>
    );
}