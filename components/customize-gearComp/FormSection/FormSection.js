"use client";

import styles from "./FormSection.module.css";

export default function FormSection({
    studentName,
    setStudentName,
    studyMode,
    setStudyMode,
}) {
    return (
        <div className={styles.formGrid}>
            {/* Student Name */}
            <div className={styles.card}>
                <label className={styles.label}>
                    STUDENT NAME
                </label>

                <input
                    type="text"
                    className={styles.input}
                    value={studentName}
                    onChange={(e) =>
                        setStudentName(e.target.value)
                    }
                    placeholder="Enter your name"
                />
            </div>

            {/* Study Mode */}
            <div className={styles.card}>
                <label className={styles.label}>
                    STUDY MODE
                </label>

                <select
                    className={styles.input}
                    value={studyMode}
                    onChange={(e) =>
                        setStudyMode(e.target.value)
                    }
                >
                    <option value="Focus Mode">
                        Focus Mode
                    </option>

                    <option value="Exam Prep">
                        Exam Prep
                    </option>

                    <option value="Revision Mode">
                        Revision Mode
                    </option>

                    <option value="Practice Mode">
                        Practice Mode
                    </option>
                </select>
            </div>

            {/* Target Exam */}
            <div className={styles.card}>
                <label className={styles.label}>
                    TARGET EXAM
                </label>

                <select className={styles.input}>
                    <option>NEET 2027</option>
                    <option>JEE 2027</option>
                    <option>Class 12 Board</option>
                    <option>Class 10 Board</option>
                </select>
            </div>

            {/* Daily Goal */}
            <div className={styles.card}>
                <label className={styles.label}>
                    DAILY STUDY GOAL
                </label>

                <select className={styles.input}>
                    <option>2 Hours</option>
                    <option>4 Hours</option>
                    <option>6 Hours</option>
                    <option>8 Hours</option>
                </select>
            </div>
        </div>
    );
}