"use client";

import { useState } from "react";
import "./SubjectCard.css";

export default function SubjectCard({
    s,
    stagger,
    onClick,
}) {
    const [hover, setHover] = useState(false);

    return (
        <button
            className="pa-subj-card"
            onClick={onClick}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
                borderColor: hover
                    ? s.color
                    : s.border,

                background: hover
                    ? s.bg.replace(
                        "0.07",
                        "0.16"
                    )
                    : s.bg,

                boxShadow: hover
                    ? `0 0 0 1px ${s.color}44,
             0 6px 24px ${s.color}22`
                    : "none",

                animationDelay: `${stagger * 55}ms`,
            }}
        >
            <span className="pa-subj-icon">
                {s.icon}
            </span>

            <span className="pa-subj-name">
                {s.name}
            </span>

            <span
                className="pa-subj-ch"
                style={{ color: s.color }}
            >
                {s.ch} Chapters
            </span>
        </button>
    );
}