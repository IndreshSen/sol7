import { Plus } from "lucide-react";
import styles from "./SquadSection.module.css";

export default function SquadSection() {
    return (
        <section className={styles.squadSection}>
            <div className={styles.squadHeader}>
                <h4>CURRENT SQUAD</h4>

                <div className={styles.squadPower}>
                    <span>Squad Power: 12.4k</span>
                </div>
            </div>

            <div className={styles.squadMembers}>

                <div className={styles.member}>
                    <div className={styles.memberAvatar}>
                        <img src="/avatar1.png" alt="" />
                        <div className={`${styles.statusDot} ${styles.online}`}></div>
                    </div>

                    <div>
                        <h5>Agent_99</h5>
                        <p>Sniper</p>
                    </div>
                </div>

                <div className={styles.member}>
                    <div className={styles.memberAvatar}>
                        <img src="/avatar2.png" alt="" />
                        <div className={`${styles.statusDot} ${styles.online}`}></div>
                    </div>

                    <div>
                        <h5>R_Knight</h5>
                        <p>Assault</p>
                    </div>
                </div>

                <div className={styles.member}>
                    <div className={styles.memberAvatar}>
                        <img src="/avatar3.png" alt="" />
                        <div className={`${styles.statusDot} ${styles.online}`}></div>
                    </div>

                    <div>
                        <h5>Pro_Shot</h5>
                        <p>Engineer</p>
                    </div>
                </div>

                <div className={`${styles.member} ${styles.add}`}>
                    <Plus size={20} />
                </div>

            </div>
        </section>
    );
}