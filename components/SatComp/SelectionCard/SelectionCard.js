"use client";

import { useState } from "react";
import "./SelectionCard.css";

import { ChevronRight } from "../Icons/Icons";

export default function SelectionCard({
    icon,
    iconText,
    label,
    sub,
    stagger,
    onClick,
}) {
    const [hover, setHover] = useState(false);

    return (
        <button
            className="pa-sel-card"
            onClick={onClick}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
                animationDelay: `${stagger * 80}ms`,
            }}
        >
            <div className="pa-sel-icon">
                {icon || (
                    <span className="pa-sel-icon-text">
                        {iconText}
                    </span>
                )}
            </div>

            <div className="pa-sel-text">
                <div className="pa-sel-label">
                    {label}
                </div>

                <div className="pa-sel-sub">
                    {sub}
                </div>
            </div>

            <div className="pa-sel-arrow">
                <ChevronRight />
            </div>
        </button>
    );
}