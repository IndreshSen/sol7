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
                animationDelay: `${stagger * 55}ms`,
            }}
        >
            <span className="pa-subj-icon">
                {s.icon}
            </span>

            <span className="pa-subj-name">
                {s.name}
            </span>

            <span className="pa-subj-ch">
                {s.ch} Chapters
            </span>
        </button>
    );
}