"use client";

import styles from "./SubjectSection.module.css";

export default function SubjectSection({
    subject,
    setSubject,
}) {
    const subjects = [
        {
            name: "Science",
            icon: "🔬",
        },
        {
            name: "Maths",
            icon: "📐",
        },
        {
            name: "English",
            icon: "📖",
        },
        {
            name: "History",
            icon: "🌍",
        },
        {
            name: "Physics",
            icon: "⚛️",
        },
        {
            name: "Chemistry",
            icon: "🧪",
        },
        {
            name: "Biology",
            icon: "🧬",
        },
        {
            name: "Computer",
            icon: "💻",
        },
    ];

    return (
        <div className={styles.sectionCard}>
            <div className={styles.header}>
                <h3>Select Subject</h3>
                <span>{subject}</span>
            </div>

            <div className={styles.subjectGrid}>
                {subjects.map((item) => (
                    <div
                        key={item.name}
                        onClick={() => setSubject(item.name)}
                        className={`${styles.subjectCard} ${subject === item.name
                                ? styles.activeSubject
                                : ""
                            }`}
                    >
                        <div className={styles.subjectIcon}>
                            {item.icon}
                        </div>

                        <p>{item.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}