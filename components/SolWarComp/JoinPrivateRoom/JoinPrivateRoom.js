import styles from "./JoinPrivateRoom.module.css";

export default function JoinPrivateRoom() {
    return (
        <section className={styles.roomCard}>
            <h2 className={styles.title}>
                JOIN PRIVATE ROOM
            </h2>

            <p className={styles.desc}>
                Enter the 8-character Room Code shared by your
                friend to join the duel instantly.
            </p>

            <input
                type="text"
                placeholder="ENTER ROOM CODE (e.g. ABC12345)"
                className={styles.input}
            />

            <div className={styles.actions}>
                <button className={styles.cancelBtn}>
                    CANCEL
                </button>

                <button className={styles.joinBtn}>
                    JOIN COMBAT
                </button>
            </div>
        </section>
    );
}