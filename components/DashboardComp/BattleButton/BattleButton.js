import Link from "next/link";
import styles from "./BattleButton.module.css";

export default function BattleButton({ children }) {
    return (
        <Link
            href="/solwar/matchmaking"
            className={styles.startButton}
        >
            {children || "START"}
        </Link>
    );
}