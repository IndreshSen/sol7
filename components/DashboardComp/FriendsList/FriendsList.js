import { FileText } from "lucide-react";
import styles from "./FriendsList.module.css";

export default function FriendsList() {
    return (
        <div className={styles.friends}>
            <h4>FRIENDS ONLINE</h4>

            <div className={styles.friend}>
                <div className={styles.friendAvatar}>
                    <img src="/avatar1.png" alt="" />
                    <div className={`${styles.statusDot} ${styles.inMenu}`}></div>
                </div>

                <div className={styles.friendInfo}>
                    <h5>John_Doubt</h5>
                    <p className={styles.menu}>In Menu</p>
                </div>

                <div className={styles.friendAction}>
                    <FileText size={14} />
                </div>
            </div>

            <div className={styles.friend}>
                <div className={styles.friendAvatar}>
                    <img src="/avatar2.png" alt="" />
                    <div className={`${styles.statusDot} ${styles.inMatch}`}></div>
                </div>

                <div className={styles.friendInfo}>
                    <h5>LuminaVibes</h5>
                    <p className={styles.match}>In Match (12:04)</p>
                </div>

                <div className={styles.friendAction}>
                    <FileText size={14} />
                </div>
            </div>

            <div className={styles.friend}>
                <div className={styles.friendAvatar}>
                    <img src="/avatar3.png" alt="" />
                    <div className={`${styles.statusDot} ${styles.online}`}></div>
                </div>

                <div className={styles.friendInfo}>
                    <h5>MaxKnight</h5>
                    <p className={styles.onlineText}>Online</p>
                </div>

                <div className={styles.friendAction}>
                    <FileText size={14} />
                </div>
            </div>
        </div>
    );
}