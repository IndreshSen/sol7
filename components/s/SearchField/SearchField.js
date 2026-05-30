"use client";

import { Search } from "lucide-react";

export default function SearchField({
    className = "",
    placeholder = "Search...",
    icon = true,
    iconSize = 18,
    value,
    onChange,
    ...props
}) {
    return (
        <div
            className={className}
            style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                padding: "10px 16px",
                color: "rgba(255,255,255,0.6)",
                minWidth: "220px",
            }}
        >
            {icon && <Search size={iconSize} style={{ flexShrink: 0 }} />}
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                style={{
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "inherit",
                    fontSize: "14px",
                    width: "100%",
                    fontFamily: "var(--font)",
                }}
                {...props}
            />
        </div>
    );
}
