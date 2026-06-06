"use client";

import { useState } from "react";
import "./TopicCard.css";

import {
    ChevronDown,
    PlayIcon,
} from "../Icons/Icons";

export default function TopicCard({
    topic,
    accentColor,
    stagger,
}) {
    const [open, setOpen] = useState(false);

    return (
        <div
            className="pa-topic-card"
            style={{
                animationDelay: `${stagger * 50}ms`,
            }}
        >
            <div className="pa-topic-row">
                <div className="pa-topic-left">
                    <div
                        className="pa-topic-dot"
                        style={{
                            background: accentColor,
                            boxShadow: `0 0 8px ${accentColor}99`,
                        }}
                    />

                    <div>
                        <div className="pa-topic-name">
                            {topic.name}
                        </div>

                        <div className="pa-topic-meta">
                            {topic.cls} · {topic.t} Topics
                        </div>
                    </div>
                </div>

                <button
                    className="pa-play-btn"
                    style={{
                        background: accentColor,
                    }}
                >
                    <PlayIcon />
                    PLAY
                </button>
            </div>

            {topic.t > 0 && (
                <button
                    className="pa-view-topics"
                    style={{
                        color: accentColor,
                    }}
                    onClick={() =>
                        setOpen(!open)
                    }
                >
                    <ChevronDown
                        rotated={open}
                    />

                    {open
                        ? "Hide Topics"
                        : "View Topics"}
                </button>
            )}

            {open && (
                <div className="pa-topics-list">
                    {Array.from(
                        { length: topic.t },
                        (_, i) => (
                            <div
                                key={i}
                                className="pa-topic-pill"
                                style={{
                                    borderColor: `${accentColor}44`,
                                    color: accentColor,
                                }}
                            >
                                Topic {i + 1}
                            </div>
                        )
                    )}
                </div>
            )}
        </div>
    );
}