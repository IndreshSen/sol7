"use client";

import { useState } from "react";

import styles from "./CustomizeGear.module.css";

import ProfileSection from "./ProfileSection/ProfileSection";
import PreviewSection from "./PreviewSection/PreviewSection";
import FormSection from "./FormSection/FormSection";
import SubjectSection from "./SubjectSection/SubjectSection";
import InventorySection from "./InventorySection/InventorySection";
import SaveSection from "./SaveSection/SaveSection";

export default function CustomizeGear() {
    const [studentName, setStudentName] =
        useState("Arjun Sharma");

    const [studyMode, setStudyMode] =
        useState("Focus Mode");

    const [subject, setSubject] =
        useState("Science");

    const handleSave = () => {
        alert("Profile Saved Successfully 🚀");
    };

    return (
        <div className={styles.customizePage}>
            <div className={styles.container}>
                {/* Header */}

                <div className={styles.pageHeader}>
                    <h1>Customize Profile</h1>

                    <p>
                        Personalize your study profile and
                        dashboard experience
                    </p>
                </div>

                {/* Hero */}

                <div className={styles.heroGrid}>
                    <ProfileSection
                        studentName={studentName}
                    />

                    <PreviewSection
                        studentName={studentName}
                        subject={subject}
                    />
                </div>

                {/* Form */}

                <FormSection
                    studentName={studentName}
                    setStudentName={setStudentName}
                    studyMode={studyMode}
                    setStudyMode={setStudyMode}
                />

                {/* Subject */}

                <SubjectSection
                    subject={subject}
                    setSubject={setSubject}
                />

                {/* Inventory */}

                <InventorySection />

                {/* Save */}

                <SaveSection
                    onSave={handleSave}
                />
            </div>
        </div>
    );
}