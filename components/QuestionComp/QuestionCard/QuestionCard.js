"use client";

import styles from "./QuestionCard.module.css";

export default function QuestionCard() {
    return (
        <section className={styles.questionCard}>

            <div className={styles.questionBox}>
                <span className={styles.label}>
                    MULTIPLE CHOICE QUESTION
                </span>

                <h2 className={styles.question}>
                    The half-life period of a first-order chemical
                    reaction is 69.3 minutes. What is the value
                    of its rate constant (k)?
                </h2>
            </div>

            <div className={styles.options}>
                <button className={styles.option}>
                    A. 0.01 min⁻¹
                </button>

                <button className={styles.option}>
                    B. 0.1 min⁻¹
                </button>

                <button className={styles.option}>
                    C. 0.001 min⁻¹
                </button>

                <button className={styles.option}>
                    D. 0.693 min⁻¹
                </button>
            </div>

            <button className={styles.submitBtn}>
                SUBMIT CHOICE →
            </button>

        </section>
    );
}