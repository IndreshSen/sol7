import Link from "next/link";
import { Pencil } from "lucide-react";
import styles from "./AgentCard.module.css";

export default function AgentCard() {
    return (
        <div className={styles.agentCard}>
            <div className={styles.eliteBadge}>
                ELITE AGENT
            </div>

            <img
                src="/elite-agent.png"
                alt="Elite Agent"
                className={styles.agentImage}
            />

            <div className={styles.overlay}></div>

            <Link
                href="/customize-gear"
                className={styles.gearBtn}
            >
                <Pencil size={16} />
                Customize Gear
            </Link>
        </div>
    );
}