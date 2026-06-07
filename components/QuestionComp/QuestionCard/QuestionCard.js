"use client";

import { useState, useEffect, useCallback } from "react";
import styles from "./QuestionCard.module.css";

/* ── Mock Exam Data ── */
const QUESTIONS = [
    {
        id: 1,
        subject: "Chemistry",
        difficulty: "Medium",
        marks: 4,
        negative: -1,
        type: "MULTIPLE CHOICE QUESTION",
        text: "The half-life period of a first-order chemical reaction is 69.3 minutes. What is the value of its rate constant (k)?",
        options: [
            "0.01 min⁻¹",
            "0.1 min⁻¹",
            "0.001 min⁻¹",
            "0.693 min⁻¹",
        ],
    },
    {
        id: 2,
        subject: "Physics",
        difficulty: "Hard",
        marks: 4,
        negative: -1,
        type: "MULTIPLE CHOICE QUESTION",
        text: "A particle moves in a circle of radius R with a constant angular velocity ω. Its displacement in time t is:",
        options: [
            "2R sin(ωt)",
            "2R sin(ωt/2)",
            "2R cos(ωt)",
            "2R cos(ωt/2)",
        ],
    },
    {
        id: 3,
        subject: "Chemistry",
        difficulty: "Easy",
        marks: 4,
        negative: -1,
        type: "MULTIPLE CHOICE QUESTION",
        text: "Which of the following is the strongest acid?",
        options: [
            "HClO₄",
            "HClO₃",
            "HClO₂",
            "HClO",
        ],
    },
    {
        id: 4,
        subject: "Physics",
        difficulty: "Medium",
        marks: 4,
        negative: -1,
        type: "MULTIPLE CHOICE QUESTION",
        text: "The dimension of Planck's constant is the same as that of:",
        options: [
            "Angular momentum",
            "Force",
            "Energy",
            "Power",
        ],
    },
    {
        id: 5,
        subject: "Biology",
        difficulty: "Easy",
        marks: 4,
        negative: -1,
        type: "MULTIPLE CHOICE QUESTION",
        text: "Which organelle is known as the 'powerhouse of the cell'?",
        options: [
            "Mitochondria",
            "Nucleus",
            "Ribosome",
            "Golgi apparatus",
        ],
    },
];

const TOTAL_QUESTIONS = 50;
const EXAM_DURATION = 180 * 60; // 3 hours in seconds

const OPTION_LABELS = ["A", "B", "C", "D"];

/* ── Question Status Constants ── */
const STATUS = {
    NOT_VISITED: "notVisited",
    NOT_ANSWERED: "notAnswered",
    ANSWERED: "answered",
    REVIEW: "review",
};

export default function QuestionCard() {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [answers, setAnswers] = useState({});
    const [statuses, setStatuses] = useState(() => {
        const init = {};
        for (let i = 0; i < TOTAL_QUESTIONS; i++) {
            init[i] = STATUS.NOT_VISITED;
        }
        init[0] = STATUS.NOT_ANSWERED;
        return init;
    });
    const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
    const [showMobileNav, setShowMobileNav] = useState(false);

    // Timer
    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft((t) => (t > 0 ? t - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Keyboard navigation
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === "ArrowRight") goNext();
            if (e.key === "ArrowLeft") goPrev();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    });

    const formatTime = (secs) => {
        const h = Math.floor(secs / 3600);
        const m = Math.floor((secs % 3600) / 60);
        const s = secs % 60;
        return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    };

    const q = QUESTIONS[currentIdx % QUESTIONS.length];

    const selectOption = (optIdx) => {
        setAnswers((prev) => ({ ...prev, [currentIdx]: optIdx }));
        setStatuses((prev) => ({
            ...prev,
            [currentIdx]: STATUS.ANSWERED,
        }));
    };

    const clearResponse = () => {
        setAnswers((prev) => {
            const next = { ...prev };
            delete next[currentIdx];
            return next;
        });
        setStatuses((prev) => ({
            ...prev,
            [currentIdx]: STATUS.NOT_ANSWERED,
        }));
    };

    const markForReview = () => {
        setStatuses((prev) => ({
            ...prev,
            [currentIdx]: STATUS.REVIEW,
        }));
    };

    const goTo = useCallback((idx) => {
        setCurrentIdx(idx);
        setStatuses((prev) => {
            if (prev[idx] === STATUS.NOT_VISITED) {
                return { ...prev, [idx]: STATUS.NOT_ANSWERED };
            }
            return prev;
        });
        setShowMobileNav(false);
    }, []);

    const goPrev = () => {
        if (currentIdx > 0) goTo(currentIdx - 1);
    };

    const goNext = () => {
        if (currentIdx < TOTAL_QUESTIONS - 1) goTo(currentIdx + 1);
    };

    const saveAndNext = () => {
        if (answers[currentIdx] === undefined) {
            setStatuses((prev) => ({
                ...prev,
                [currentIdx]: STATUS.NOT_ANSWERED,
            }));
        }
        goNext();
    };

    // Stats
    const answeredCount = Object.values(statuses).filter(
        (s) => s === STATUS.ANSWERED
    ).length;
    const reviewCount = Object.values(statuses).filter(
        (s) => s === STATUS.REVIEW
    ).length;
    const progressPercent =
        (answeredCount / TOTAL_QUESTIONS) * 100;

    const difficultyClass =
        q.difficulty === "Easy"
            ? styles.badgeEasy
            : q.difficulty === "Hard"
              ? styles.badgeHard
              : styles.badgeMedium;

    const getNavClass = (idx) => {
        if (idx === currentIdx) return styles.navCurrent;
        const s = statuses[idx];
        if (s === STATUS.ANSWERED) return styles.navAnswered;
        if (s === STATUS.NOT_ANSWERED) return styles.navNotAnswered;
        if (s === STATUS.REVIEW) return styles.navReview;
        return styles.navBtn;
    };

    /* ── Navigator Panel Markup (shared desktop & mobile) ── */
    const navigatorContent = (
        <>
            <div className={styles.navTitle}>
                QUESTION NAVIGATOR
            </div>

            <div className={styles.navGrid}>
                {Array.from(
                    { length: TOTAL_QUESTIONS },
                    (_, i) => (
                        <button
                            key={i}
                            className={getNavClass(i)}
                            onClick={() => goTo(i)}
                        >
                            {i + 1}
                        </button>
                    )
                )}
            </div>

            <div className={styles.navLegend}>
                <div className={styles.legendItem}>
                    <div className={`${styles.legendDot} ${styles.dotCurrent}`} />
                    Current
                </div>
                <div className={styles.legendItem}>
                    <div className={`${styles.legendDot} ${styles.dotAnswered}`} />
                    Answered ({answeredCount})
                </div>
                <div className={styles.legendItem}>
                    <div className={`${styles.legendDot} ${styles.dotNotAnswered}`} />
                    Not Answered
                </div>
                <div className={styles.legendItem}>
                    <div className={`${styles.legendDot} ${styles.dotReview}`} />
                    Review ({reviewCount})
                </div>
                <div className={styles.legendItem}>
                    <div className={`${styles.legendDot} ${styles.dotNotVisited}`} />
                    Not Visited
                </div>
            </div>
        </>
    );

    return (
        <section className={styles.examArena}>
            {/* ── Header ── */}
            <div className={styles.header}>
                <div className={styles.headerLeft}>
                    <span className={styles.questionNum}>
                        Question {currentIdx + 1}/{TOTAL_QUESTIONS}
                    </span>

                    <span className={`${styles.badge} ${styles.badgeSubject}`}>
                        {q.subject}
                    </span>

                    <span className={`${styles.badge} ${difficultyClass}`}>
                        {q.difficulty}
                    </span>
                </div>

                <div className={styles.headerRight}>
                    <div className={styles.marksBox}>
                        <span className={styles.markPositive}>
                            +{q.marks}
                        </span>
                        <span className={styles.markNegative}>
                            {q.negative}
                        </span>
                    </div>

                    <div className={styles.timer}>
                        <span className={styles.timerIcon}>⏱</span>
                        {formatTime(timeLeft)}
                    </div>
                </div>
            </div>

            {/* ── Progress ── */}
            <div className={styles.progressSection}>
                <div className={styles.progressTrack}>
                    <div
                        className={styles.progressFill}
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
                <div className={styles.progressMeta}>
                    <span>Attempted: {answeredCount}/{TOTAL_QUESTIONS}</span>
                    <span>Remaining: {TOTAL_QUESTIONS - answeredCount}</span>
                </div>
            </div>

            {/* ── Body: Question + Navigator ── */}
            <div className={styles.body}>
                {/* Left: Question */}
                <div className={styles.questionPanel}>
                    <span className={styles.questionLabel}>
                        {q.type}
                    </span>

                    <h2 className={styles.questionText}>
                        {q.text}
                    </h2>

                    <div className={styles.options}>
                        {q.options.map((opt, i) => {
                            const isSelected = answers[currentIdx] === i;
                            return (
                                <button
                                    key={i}
                                    className={
                                        isSelected
                                            ? styles.optionSelected
                                            : styles.option
                                    }
                                    onClick={() => selectOption(i)}
                                >
                                    <span className={styles.optionIndicator}>
                                        {OPTION_LABELS[i]}
                                    </span>
                                    <span className={styles.optionText}>
                                        {opt}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Right: Navigator (Desktop) */}
                <div className={styles.navigator}>
                    {navigatorContent}
                </div>
            </div>

            {/* ── Action Bar ── */}
            <div className={styles.actionBar}>
                <div className={styles.actionGroup}>
                    <button
                        className={styles.actionBtn}
                        onClick={goPrev}
                        disabled={currentIdx === 0}
                    >
                        <span className={styles.actionBtnIcon}>←</span>
                        <span>Previous</span>
                    </button>

                    <button
                        className={styles.actionBtn}
                        onClick={goNext}
                        disabled={currentIdx === TOTAL_QUESTIONS - 1}
                    >
                        <span>Next</span>
                        <span className={styles.actionBtnIcon}>→</span>
                    </button>

                    <button
                        className={styles.actionBtn}
                        onClick={clearResponse}
                    >
                        <span className={styles.actionBtnIcon}>✕</span>
                        <span>Clear</span>
                    </button>

                    <button
                        className={styles.reviewBtn}
                        onClick={markForReview}
                    >
                        <span className={styles.actionBtnIcon}>⚑</span>
                        <span>Review</span>
                    </button>
                </div>

                <button
                    className={styles.saveBtn}
                    onClick={saveAndNext}
                >
                    Save & Next →
                </button>
            </div>

            {/* ── Mobile: Navigator Toggle ── */}
            <button
                className={styles.navToggle}
                onClick={() => setShowMobileNav(true)}
            >
                ☰
            </button>

            {/* ── Mobile: Full-screen Navigator ── */}
            {showMobileNav && (
                <div className={styles.mobileNav}>
                    <button
                        className={styles.mobileNavClose}
                        onClick={() => setShowMobileNav(false)}
                    >
                        ✕
                    </button>
                    {navigatorContent}
                </div>
            )}
        </section>
    );
}