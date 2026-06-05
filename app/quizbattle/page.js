"use client";
import styles from "./QuizBattle.module.css";
import ChallengeNow from "@/components/QuizBattleComp/ChallengeNow/ChallengeNow";
import SubjectArena from "@/components/QuizBattleComp/SubjectArena/SubjectArena";
import SolveTimer from "@/components/QuizBattleComp/SolveTimer/SolveTimer";

export default function QuizBattlePage() {
    return (
        <main className={styles.page}>

            {/* Header */}
            <div className={styles.header}>
                <h1 className={styles.title}>Quiz Battle</h1>
                <p className={styles.sub}>Choose your subject, set your timer, and challenge now.</p>
            </div>

            {/* Subject Arena — map section */}
            <SubjectArena />

            {/* Solve Timer — time per round */}
            <SolveTimer />

            {/* Challenge Now — main big button */}
            <ChallengeNow />

        </main>
    );
}