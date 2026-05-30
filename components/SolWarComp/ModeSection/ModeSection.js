import styles from "./ModeSection.module.css";

export default function ModeSection({
    modes,
    selectedMode,
    setSelectedMode,
}) {
    return (
        <section className={styles.modeSection}>
            <div className={styles.sectionTop}>
                <h2>Battle Configuration</h2>
                <span>{modes.length} modes</span>
            </div>

            <div className={styles.modeGrid}>
                {modes.map((mode) => (
                    <div
                        key={mode.title}
                        className={`${styles.modeCard} ${selectedMode === mode.title
                            ? styles.activeMode
                            : ""
                            }`}
                        onClick={() =>
                            setSelectedMode(mode.title)
                        }
                    >
                        {mode.icon}
                        <h3>{mode.title}</h3>
                        <p>{mode.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}