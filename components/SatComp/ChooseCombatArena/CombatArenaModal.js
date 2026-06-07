"use client";

import { useEffect } from "react";
import Link from "next/link";

import styles from "./CombatArenaModal.module.css";

export default function CombatArenaModal({
    isOpen,
    onClose,
    subjectName,
    topicName,
}) {
    useEffect(() => {
        if (!isOpen) return;

        const handleEsc = (e) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleEsc);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEsc);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const displayTitle = subjectName && topicName
        ? `${subjectName} - ${topicName}`
        : "Physical Chemistry - Thermodynamics";

    return (
        <div className={styles.overlay} onClick={handleOverlayClick}>
            <div className={styles.modal} role="dialog" aria-modal="true">

                <button
                    className={styles.closeBtn}
                    onClick={onClose}
                >
                    ✕
                </button>

                <div className={styles.icon}>
                    ✨
                </div>

                <h2>CHOOSE COMBAT ARENA</h2>

                <div className={styles.subjectBox}>
                    <span>SUBJECT / CHAPTER</span>

                    <h3>
                        {displayTitle}
                    </h3>
                </div>


                <Link href="/sat-question" className={styles.selfTest} onClick={onClose}>
                    <div>
                        <h4>START SELF TEST</h4>

                        <p>
                            Solo Testing with instant analytics.
                        </p>
                    </div>

                    <span>→</span>
                </Link>

                <Link href="/solwar/direct-combat" className={styles.solWar} onClick={onClose}>
                    <div>
                        <h4>ENTER SOL WAR (1v1 CLASH)</h4>

                        <p>
                            Battle live opponents & win SOL coins!
                        </p>
                    </div>

                    <span>→</span>
                </Link>

            </div>
        </div>
    );
}