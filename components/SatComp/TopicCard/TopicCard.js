"use client";

import { useState } from "react";
import Playbutton from "../Playbtn/Playbutton"
import "./TopicCard.css";

import {
    ChevronDown,
    PlayIcon,
} from "../Icons/Icons";

export default function TopicCard({
    topic,
    accentColor,
    stagger,
    onPlay,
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
                    <div className="pa-topic-dot" />

                    <div>
                        <div className="pa-topic-name">
                            {topic.name}
                        </div>

                        <div className="pa-topic-meta">
                            {topic.cls} · {topic.t} Topics
                        </div>
                    </div>
                </div>

                <Playbutton onClick={onPlay} />
            </div>

            {topic.t > 0 && (
                <button
                    className="pa-view-topics"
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