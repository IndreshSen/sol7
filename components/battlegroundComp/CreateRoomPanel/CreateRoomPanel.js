"use client";

import React from "react";
import styles from "./CreateRoomPanel.module.css"; // Mapping styles module cleanly

export default function CreateRoomPanel({
    selectedExam,
    setSelectedExam,
    examsList,
    handleCreateRoom
}) {
    return (
        <div className={styles.panelWrapper}>
            {/* 1. EXAM STREAM SELECTION DROPDOWN */}
            <p className={styles.panelLabel}>Exam Stream</p>
            <select
                value={selectedExam}
                onChange={(e) => setSelectedExam(e.target.value)}
                className={styles.streamSelect}
            >
                {examsList.map((ex) => <option key={ex}>{ex}</option>)}
            </select>

            {/* 2. SUBMIT ACTION DEPLOY TRIGGER */}
            <button className={styles.submitButton} onClick={handleCreateRoom}>
                ➕ Create Custom Room
            </button>
        </div>
    );
}