"use client";

import styles from "./ChapterPicker.module.css";

export default function ChapterPicker({ chapters = [], selected, onSelect }) {
    if (!chapters.length) return null;

    return (
        <section className={styles.chapterPicker}>
            <div className={styles.top}>
                <span className={styles.stepNum}>03</span>
                <h4>Choose Chapter</h4>
                {selected && <span className={styles.stepBadge}>{selected}</span>}
            </div>

            <div className={styles.chapterGrid}>
                {chapters.map((c) => (
                    <button
                        key={c}
                        type="button"
                        className={`${styles.chapterBtn} ${selected === c ? styles.active : ""}`}
                        onClick={() => onSelect(c)}
                    >
                        {selected === c && <span className={styles.check}>✓</span>}
                        {c}
                    </button>
                ))}
            </div>
        </section>
    );
}