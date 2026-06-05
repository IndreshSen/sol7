import styles from "./BattleModes.module.css";

export default function BattleModes() {
  const modes = [
    {
      title: "DIRECT COMBAT",
      desc: "Match instantly with online rivals.",
    },
    {
      title: "PLAY WITH FRIEND",
      desc: "Create private room and challenge friends.",
    },
    {
      title: "RANKED ARENA",
      desc: "Climb ranks and earn rewards.",
    },
    {
      title: "TOURNAMENT",
      desc: "Compete in scheduled events.",
    },
  ];

  return (
    <section className={styles.battleModes}>
      <h2 className={styles.sectionTitle}>CHOOSE BATTLE MODE</h2>

      <div className={styles.modeGrid}>
        {modes.map((item) => (
          <div className={styles.modeCard} key={item.title}>
            <div className={styles.modeIcon}>⚔️</div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>

            <button className={styles.modeEnterBtn}>
              ENTER MODE
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}