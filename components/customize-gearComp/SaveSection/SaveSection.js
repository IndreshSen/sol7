"use client";

import styles from "./SaveSection.module.css";

export default function SaveSection({
    onSave,
}) {
    return (
        <div className={styles.saveContainer}>
            <button
                className={styles.saveBtn}
                onClick={onSave}
            >
                <span>💾</span>
                SAVE PROFILE
            </button>

            <p className={styles.saveText}>
                Save your profile settings and study preferences.
            </p>
        </div>
    );
}