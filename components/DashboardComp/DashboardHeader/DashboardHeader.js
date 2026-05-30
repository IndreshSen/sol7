import styles from "./DashboardHeader.module.css";

export default function DashboardHeader() {
    return (
        <header className={styles.header}>
            <div className={styles.left}>

                <span className={styles.region}>
                    ● Region: NA-West
                </span>
            </div>
        </header>
    );
}