"use client";

import { useState } from "react";
import styles from "./SolveTimer.module.css";

const options = [
    { label: "5 min", value: 5 },
    { label: "10 min", value: 10 },
    { label: "15 min", value: 15 },
    { label: "20 min", value: 20 },
    { label: "25 min", value: 25 },
    { label: "30 min", value: 30 },
];

export default function SolveTimer() {
    const [selected, setSelected] = useState(10);

    return (
        <section className={styles.solveTimer}>
            <div className={styles.top}>
                <h2>Time per Round</h2>
                <span>⏱ {selected} min selected</span>
            </div>

            <div className={styles.optionRow}>
                {options.map((o) => (
                    <button
                        key={o.value}
                        className={`${styles.option} ${selected === o.value ? styles.active : ""}`}
                        onClick={() => setSelected(o.value)}
                        type="button"
                    >
                        {o.label}
                    </button>
                ))}
            </div>
        </section>
    );
}