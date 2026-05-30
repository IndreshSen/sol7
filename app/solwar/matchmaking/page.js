"use client";

import { useState, useEffect } from "react";
import styles from "./Matchmaking.module.css";

export default function MatchmakingScreen({ onCancel }) {
    const [seconds, setSeconds] = useState(1044); // 17:24

    useEffect(() => {
        const timer = setInterval(() => {
            setSeconds((s) => (s > 0 ? s - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const format = (s) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${m}:${sec.toString().padStart(2, "0")}s`;
    };

    return (
        <div className={styles.screen}>

            {/* Radar Background */}
            <div className={styles.radar}>
                <div className={styles.radarRing} />
                <div className={styles.radarRing} />
                <div className={styles.radarRing} />
                <div className={styles.radarCenter} />
                <div className={styles.radarLine} />
            </div>

            {/* Agent Card */}
            <div className={styles.agentCard}>
                <div className={styles.agentAvatar}>
                    <img src="/avatar1.png" alt="Alex Rivera" />
                </div>

                <h3 className={styles.agentName}>Alex Rivera</h3>

                <div className={styles.agentBadges}>
                    <span className={styles.badgeLvl}>LVL 42</span>
                    <span className={styles.badgeRank}>GOLD III</span>
                </div>

                <div className={styles.agentStats}>
                    <div className={styles.statRow}>
                        <span>Win Rate</span>
                        <span className={styles.statVal}>68.4%</span>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: "68.4%" }} />
                    </div>

                    <div className={styles.statRow}>
                        <span>Win Streak</span>
                        <span className={styles.statAccent}>5 Games</span>
                    </div>
                </div>
            </div>

            {/* Squad placeholder (right side) */}
            <div className={styles.squadPlaceholder}>
                <div className={styles.phRow} />
                <div className={styles.phRow} style={{ width: "60%" }} />
                <div className={styles.phRow} style={{ width: "80%" }} />
                <div className={styles.phRow} style={{ width: "50%" }} />
                <div className={styles.phRow} />
            </div>

            {/* Center Text */}
            <div className={styles.centerText}>
                <h2 className={styles.searchingTitle}>Searching for<br />Opponent...</h2>
                <p className={styles.waitTime}>
                    Estimated wait time:{" "}
                    <span className={styles.timeAccent}>{format(seconds)}</span>
                </p>
            </div>

            {/* Tip Card */}
            <div className={styles.tipCard}>
                <div className={styles.tipIcon}>💡</div>
                <div className={styles.tipText}>
                    <p className={styles.tipLabel}>DID YOU KNOW?</p>
                    <p>
                        Quick Tip: Solving previous years&apos;{" "}
                        <span className={styles.tipAccent}>Sol War</span>{" "}
                        questions increases your battle win rate by{" "}
                        <span className={styles.tipAccent}>25%</span>!
                    </p>
                </div>
            </div>

            {/* Cancel Button */}
            <button className={styles.cancelBtn} onClick={onCancel}>
                ✕ Cancel Search
            </button>

        </div>
    );
}
