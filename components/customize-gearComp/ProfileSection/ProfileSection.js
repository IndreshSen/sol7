"use client";

import styles from "./ProfileSection.module.css";

export default function ProfileSection({
    studentName,
}) {
    return (
        <div className={styles.profileCard}>
            <div className={styles.avatarWrapper}>
                <div className={styles.avatar}>
                    {studentName?.charAt(0) || "A"}
                </div>

                <div className={styles.online}></div>
            </div>

            <h2 className={styles.name}>
                {studentName}
            </h2>

            <div className={styles.topperBadge}>
                ⭐ Top Performer
            </div>

            <p className={styles.rank}>
                AIR Target: Top 100
            </p>

            <div className={styles.stats}>
                <div className={styles.statCard}>
                    <strong>48</strong>
                    <span>Subjects</span>
                </div>

                <div className={styles.statCard}>
                    <strong>92%</strong>
                    <span>CGPA</span>
                </div>

                <div className={styles.statCard}>
                    <strong>126</strong>
                    <span>Days</span>
                </div>
            </div>

            <div className={styles.progressSection}>
                <div className={styles.progressInfo}>
                    <span>Profile Progress</span>
                    <strong>86%</strong>
                </div>

                <div className={styles.progressBar}>
                    <div
                        className={styles.progressFill}
                    ></div>
                </div>
            </div>
        </div>
    );
}