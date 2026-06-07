import styles from "./PlayButton.module.css";

export default function PlayButton({
    children = "PLAY",
    onClick,
    className = "",
}) {
    return (
        <button
            className={`${styles.playButton} ${className}`}
            onClick={onClick}
        >
            <span className={styles.icon}>▶</span>

            <span>{children}</span>
        </button>
    );
}