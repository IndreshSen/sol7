import { Star, FlaskConical } from "lucide-react";
import styles from "./EventsSection.module.css";

export default function EventsSection() {
    return (
        <div className={styles.events}>
            <h3>SPECIAL EVENTS</h3>

            <div className={styles.eventGrid}>
                <div className={styles.eventCard}>
                    <Star size={24} />

                    <div className={styles.eventInfo}>
                        <h4>Double XP Weekend</h4>
                        <p>Starts in 14h 22m</p>

                        <span className={`${styles.eventStatus} ${styles.upcoming}`}>
                            ACTIVE SOON
                        </span>
                    </div>
                </div>

                <div className={styles.eventCard}>
                    <FlaskConical size={24} />

                    <div className={styles.eventInfo}>
                        <h4>Science Sprint</h4>
                        <p>Top 10 win Rare Skins</p>

                        <span className={`${styles.eventStatus} ${styles.ongoing}`}>
                            ONGOING
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}