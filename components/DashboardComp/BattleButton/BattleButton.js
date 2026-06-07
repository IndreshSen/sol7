import Link from "next/link";
import styles from "./BattleButton.module.css";

export default function BattleButton({ children }) {
    return (
        <Link
            href="/solwar/direct-combat"
            className={styles.startButton}
        >
            {children || "START"}
        </Link>
    );
}