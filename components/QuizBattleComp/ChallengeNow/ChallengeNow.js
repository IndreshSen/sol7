"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./ChallengeNow.module.css";

export default function ChallengeNow() {
    const pathname = usePathname();
    const isQuizBattle = pathname === "/quizbattle";

    return isQuizBattle ? (
        <Link href="/solwar" className={`${styles.challengeBtn} ${styles.confirmed}`}>
            ✓ CONFIRMED
        </Link>
    ) : (
        <Link href="/quizbattle" className={styles.challengeBtn}>
            QUIZ BATTLE
        </Link>
    );
}