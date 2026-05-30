"use client";

import styles from "./InventorySection.module.css";

export default function InventorySection() {
    const inventory = [
        {
            icon: "📚",
            title: "Books",
        },
        {
            icon: "📝",
            title: "Notes",
        },
        {
            icon: "🎧",
            title: "Focus Music",
        },
        {
            icon: "💡",
            title: "Ideas",
        },
        {
            icon: "📏",
            title: "Tools",
        },
        {
            icon: "⏱️",
            title: "Timer",
        },
        {
            icon: "📊",
            title: "Analytics",
        },
        {
            icon: "🎯",
            title: "Goals",
        },
    ];

    return (
        <div className={styles.sectionCard}>
            <div className={styles.header}>
                <h3>Study Inventory</h3>
                <span>8 Items</span>
            </div>

            <div className={styles.inventoryGrid}>
                {inventory.map((item, index) => (
                    <div
                        key={index}
                        className={styles.inventoryItem}
                    >
                        <div className={styles.icon}>
                            {item.icon}
                        </div>

                        <p>{item.title}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}