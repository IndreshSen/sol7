"use client";

import "./Breadcrumb.css";

export default function Breadcrumb({
    exam,
    lang,
    subj,
    onNav,
}) {
    const items = [];

    if (exam)
        items.push({
            label: exam.label,
            screen: "s2",
        });

    if (lang)
        items.push({
            label: lang.label,
            screen: "s3",
        });

    if (subj)
        items.push({
            label: subj.name,
            screen: "s4",
        });

    if (!items.length) return null;

    return (
        <nav className="pa-breadcrumb">
            <span
                className="bc-link"
                onClick={() => onNav("s1")}
            >
                Home
            </span>

            {items.map((item, index) => (
                <div
                    key={item.screen}
                    className="bc-item"
                >
                    <span className="bc-sep">
                        ›
                    </span>

                    {index < items.length - 1 ? (
                        <span
                            className="bc-link"
                            onClick={() =>
                                onNav(item.screen)
                            }
                        >
                            {item.label}
                        </span>
                    ) : (
                        <span className="bc-cur">
                            {item.label}
                        </span>
                    )}
                </div>
            ))}
        </nav>
    );
}