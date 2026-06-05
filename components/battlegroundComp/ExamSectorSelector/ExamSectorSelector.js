"use client";

import React from "react";
import styles from "./ExamSectorSelector.module.css"; // Mapping pure modular stylesheet cleanly

export default function ExamSectorSelector({
  questionStatus,
  activeSection,
  setActiveSection,
  setCurrentQuestionIdx
}) {
  return (
    <div className={styles.sectorCardWrapper}>
      <h3 className={styles.panelTitle}>
        SELECT COMBAT SECTOR
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {Object.keys(questionStatus).map((secKey) => {
          const isActive = activeSection === secKey;
          return (
            <button
              key={secKey}
              onClick={() => {
                setActiveSection(secKey);
                setCurrentQuestionIdx(0);
              }}
              className={`${styles.sectorButton} ${isActive ? styles.sectorButtonActive : ""}`}
            >
              🎯 {secKey.replace("_", " ").toUpperCase()}
            </button>
          );
        })}
      </div>
    </div>
  );
}