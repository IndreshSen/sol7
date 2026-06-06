"use client";

import { useState } from "react";
import "./SelectionCard.css";

import { ChevronRight } from "../Icons/Icons";

export default function SelectionCard({
    color,
    border,
    glow,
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
                borderColor: hover ? color : border,
                background: hover
                    ? glow.replace(/[\d.]+\)$/, "0.22)")
                    : "var(--bg-card)",
                boxShadow: hover
                    ? `0 0 0 1px ${color}33, 0 8px 28px ${glow}`
                    : "none",
                animationDelay: `${stagger * 80}ms`,
            }}
        >
            <div
                className="pa-sel-icon"
                style={{
                    background: glow,
                    border: `1px solid ${border}`,
                    color,
                }}
            >
                {icon || (
                    <span className="pa-sel-icon-text">
                        {iconText}
                    </span>
                )}
            </div>

            <div className="pa-sel-text">
                <div
                    className="pa-sel-label"
                    style={{ color }}
                >
                    {label}
                </div>

                <div className="pa-sel-sub">
                    {sub}
                </div>
            </div>

            <div
                className="pa-sel-arrow"
                style={{
                    color: hover
                        ? color
                        : "var(--border)",
                }}
            >
                <ChevronRight />
            </div>
        </button>
    );
}