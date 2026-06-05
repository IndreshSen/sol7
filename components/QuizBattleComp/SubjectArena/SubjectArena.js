"use client";

import { useState } from "react";
import styles from "./SubjectArena.module.css";
import ChapterPicker from "@/components/QuizBattleComp/ChapterPicker/ChapterPicker";

const subjects = [
    {
        id: "neet",
        label: "NEET",
        icon: "🩺",
        tag: "Medical",
        color: "rgba(16, 185, 129, 0.15)",
        border: "rgba(16, 185, 129, 0.4)",
        topics: {
            Biology: ["Cell Biology", "Genetics", "Human Physiology", "Plant Kingdom", "Ecology", "Evolution"],
            Physics: ["Motion", "Thermodynamics", "Optics", "Electrostatics", "Modern Physics"],
            Chemistry: ["Atomic Structure", "Chemical Bonding", "Equilibrium", "Organic Chemistry", "Biomolecules"],
        },
    },
    {
        id: "jee",
        label: "JEE",
        icon: "⚙️",
        tag: "Engineering",
        color: "rgba(58, 134, 255, 0.15)",
        border: "rgba(58, 134, 255, 0.4)",
        topics: {
            Maths: ["Limits & Continuity", "Integration", "Matrices", "Probability", "Coordinate Geometry", "Vectors"],
            Physics: ["Kinematics", "Laws of Motion", "Work & Energy", "Waves", "Electrostatics", "Optics"],
            Chemistry: ["Mole Concept", "Thermodynamics", "Electrochemistry", "Hydrocarbons", "Polymers"],
        },
    },
    {
        id: "upsc",
        label: "UPSC",
        icon: "🏛️",
        tag: "Civil Services",
        color: "rgba(247, 127, 0, 0.12)",
        border: "rgba(247, 127, 0, 0.4)",
        topics: {
            History: ["Ancient India", "Medieval India", "Modern India", "World History", "Art & Culture"],
            Polity: ["Constitution", "Parliament", "Judiciary", "Federalism", "Local Governance"],
            Geography: ["Physical Geography", "Indian Geography", "World Geography", "Climate", "Resources"],
            Economy: ["Basics of Economics", "Planning", "Banking", "Budget", "International Trade"],
        },
    },
    {
        id: "board",
        label: "Board",
        icon: "📚",
        tag: "Class 10 / 12",
        color: "rgba(106, 76, 147, 0.15)",
        border: "rgba(106, 76, 147, 0.4)",
        topics: {
            Maths: ["Real Numbers", "Polynomials", "Quadratic Equations", "Triangles", "Statistics", "Probability"],
            Science: ["Chemical Reactions", "Electricity", "Magnetic Effects", "Life Processes", "Heredity"],
            English: ["Reading", "Writing", "Grammar", "Literature"],
            SST: ["Resources", "Democracy", "Money & Credit", "Nationalism", "Consumer Rights"],
        },
    },
];

export default function SubjectArena() {
    const [selectedExam, setSelectedExam] = useState(null);
    const [selectedTopic, setSelectedTopic] = useState(null);
    const [selectedChapter, setSelectedChapter] = useState(null);

    const activeSub = subjects.find((s) => s.id === selectedExam);
    const activeChapters = activeSub && selectedTopic ? activeSub.topics[selectedTopic] : [];

    return (
        <section className={styles.arena}>

            {/* Header */}
            <div className={styles.top}>
                <h2>Subject Arena</h2>
                <span>{subjects.length} Exams</span>
            </div>

            {/* Step 1 — Exam */}
            <div className={styles.mapGrid}>
                {subjects.map((s) => (
                    <div
                        key={s.id}
                        className={`${styles.mapCard} ${selectedExam === s.id ? styles.activeCard : ""}`}
                        style={selectedExam === s.id ? { background: s.color, borderColor: s.border } : {}}
                        onClick={() => {
                            setSelectedExam(s.id);
                            setSelectedTopic(null);
                            setSelectedChapter(null);
                        }}
                    >
                        <div className={styles.cardTop}>
                            <span className={styles.examIcon}>{s.icon}</span>
                            {selectedExam === s.id && (
                                <span className={styles.selectedBadge}>SELECTED</span>
                            )}
                        </div>
                        <h3>{s.label}</h3>
                        <p className={styles.tag}>{s.tag}</p>
                    </div>
                ))}
            </div>

            {/* Step 2 — Topic */}
            {activeSub && (
                <div className={styles.stepSection}>
                    <div className={styles.stepHeader}>
                        <span className={styles.stepNum}>02</span>
                        <h4>Choose Subject</h4>
                        {selectedTopic && <span className={styles.stepBadge}>{selectedTopic}</span>}
                    </div>

                    <div className={styles.topicRow}>
                        {Object.keys(activeSub.topics).map((t) => (
                            <button
                                key={t}
                                type="button"
                                className={`${styles.topicBtn} ${selectedTopic === t ? styles.activeTopic : ""}`}
                                onClick={() => {
                                    setSelectedTopic(t);
                                    setSelectedChapter(null);
                                }}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Step 3 — Chapter (alag component) */}
            <ChapterPicker
                chapters={activeChapters}
                selected={selectedChapter}
                onSelect={setSelectedChapter}
            />

        </section>
    );
}