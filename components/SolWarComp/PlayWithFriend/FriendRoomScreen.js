"use client";

import { useState } from "react";
import styles from "./FriendRoomScreen.module.css";

export default function FriendRoomScreen({
    onCancel,
}) {
    const [roomCode] = useState("SOLWAR3947");

    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(
                roomCode
            );
            alert("Room code copied!");
        } catch (error) {
            console.error(error);
        }
    };

    const shareRoom = async () => {
        if (navigator.share) {
            await navigator.share({
                title: "Join My Sol War Room",
                text: `Join my room using code: ${roomCode}`,
            });
        } else {
            copyCode();
        }
    };

    return (
        <div className={styles.screen}>
            {/* Background Glow */}
            <div className={styles.bgGlow}></div>

            {/* Main Card */}
            <div className={styles.roomCard}>
                <div className={styles.statusBadge}>
                    ROOM CREATED
                </div>

                <h1 className={styles.title}>
                    Waiting For Friend
                    <br />
                    To Join...
                </h1>

                <p className={styles.subtitle}>
                    Share the room code with your
                    friend and wait for them to
                    join.
                </p>

                {/* Room Code */}
                <div className={styles.codeBox}>
                    <span>{roomCode}</span>
                </div>

                {/* Actions */}
                <div className={styles.actions}>
                    <button
                        className={styles.copyBtn}
                        onClick={copyCode}
                    >
                        Copy Code
                    </button>

                    <button
                        className={styles.shareBtn}
                        onClick={shareRoom}
                    >
                        Share Room
                    </button>
                </div>

                {/* Tip */}
                <div className={styles.tipCard}>
                    <div className={styles.tipIcon}>
                        💡
                    </div>

                    <div>
                        <h4>QUICK TIP</h4>

                        <p>
                            Invite friends with
                            similar skill levels for
                            more competitive battles.
                        </p>
                    </div>
                </div>

                {/* Friend Status */}
                <div className={styles.waitingBox}>
                    <div
                        className={styles.pulse}
                    ></div>

                    <span>
                        Waiting for player...
                    </span>
                </div>

                {/* Cancel */}
                <button
                    className={styles.cancelBtn}
                    onClick={onCancel}
                >
                    ✕ Abandon Matchmaking
                </button>
            </div>
        </div>
    );
}