"use client";

import styles from "./PreviewSection.module.css";

export default function PreviewSection({
    studentName,
    subject,
}) {
    const subjectIcons = {
        Science: "🔬",
        Maths: "📐",
        English: "📖",
        History: "🌍",
    };

    return (
        <div className={styles.previewCard}>
            <div className={styles.previewTag}>
                {subject}
            </div>

            <div className={styles.glow}></div>

            <div className={styles.previewIcon}>
                {subjectIcons[subject]}
            </div>

            <h2 className={styles.title}>
                {studentName}
            </h2>

            <p className={styles.subtitle}>
                Future Topper
            </p>

            <div className={styles.levelCard}>
                <span>Level</span>
                <strong>24</strong>
            </div>
        </div>
    );
}