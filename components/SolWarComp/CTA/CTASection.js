import styles from "./CTASection.module.css";

export default function CTASection() {
    return (
        <section className={styles.cta}>
            <h2>
                READY TO
                <br />
                CLIMB THE RANKS?
            </h2>

            <p>
                Join thousands of warriors and prove your knowledge.
            </p>

            <button className={styles.ctaBtn}>
                JOIN BATTLE NOW
            </button>
        </section>
    );
}