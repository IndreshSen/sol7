"use client";

import { useState, useEffect } from "react";
import styles from "./MatchmakingScreen.module.css";
import AgentCard from "@/components/DashboardComp/AgentCard/AgentCard";

export default function MatchmakingScreen({
    onCancel,
}) {
    const [seconds, setSeconds] = useState(1044);

    useEffect(() => {
        const timer = setInterval(() => {
            setSeconds((prev) =>
                prev > 0 ? prev - 1 : 0
            );
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (total) => {
        const mins = Math.floor(total / 60);
        const secs = total % 60;

        return `${mins}:${secs
            .toString()
            .padStart(2, "0")}s`;
    };

    return (
        <div className={styles.screen}>
            {/* Radar Background */}
            <div className={styles.radar}>
                <div className={styles.ring}></div>
                <div className={styles.ring}></div>
                <div className={styles.ring}></div>

                <div className={styles.centerDot}></div>

                <div className={styles.scanLine}></div>
            </div>
            <div className={styles.agentCard}>
                <AgentCard />
            </div>


            {/* Opponent Placeholder */}
            <div className={styles.placeholder}>
                <div className={styles.bar}></div>
                <div
                    className={styles.bar}
                    style={{ width: "70%" }}
                ></div>
                <div
                    className={styles.bar}
                    style={{ width: "55%" }}
                ></div>
                <div
                    className={styles.bar}
                    style={{ width: "80%" }}
                ></div>
            </div>

            {/* Search Text */}
            <div className={styles.centerContent}>
                <h1 className={styles.title}>
                    Searching For
                    <br />
                    Opponent...
                </h1>

                <p className={styles.waitText}>
                    Estimated wait time:
                    <span className={styles.timer}>
                        {" "}
                        {formatTime(seconds)}
                    </span>
                </p>
            </div>

            {/* Tip Card */}
            <div className={styles.tipCard}>
                <div className={styles.tipIcon}>
                    💡
                </div>

                <div>
                    <h4 className={styles.tipTitle}>
                        DID YOU KNOW?
                    </h4>

                    <p className={styles.tipDesc}>
                        Solving previous year
                        questions can improve your
                        battle win rate by{" "}
                        <span>
                            25%
                        </span>.
                    </p>
                </div>
            </div>

            {/* Cancel Button */}
            <button
                className={styles.cancelBtn}
                onClick={onCancel}
            >
                ✕ Cancel Search
            </button>
        </div>
    );
}