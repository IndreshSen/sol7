"use client";

import HeroSection from "@/components/SolWarComp/HeroSection/HeroSection";
import StatsSection from "@/components/SolWarComp/StatsSection/StatsSection";
import BattleModes from "@/components/SolWarComp/BattleMode/BattleMode";
import AgentCard from "@/components/DashboardComp/AgentCard/AgentCard";
import BattlePass from "@/components/SolWarComp/BattlePass/BattlePass";
import JoinPrivateRoom from "@/components/SolWarComp/JoinPrivateRoom/JoinPrivateRoom";

import styles from "./Solwar.module.css";

export default function SolWarPage() {
  return (
    <main className={styles.solwarPage}>

      {/* Hero */}
      <section className={styles.heroSection}>
        <HeroSection />
      </section>

      {/* Stats */}
      <section className={styles.statsArea}>
        <StatsSection />
      </section>

      {/* Main Layout */}
      <section className={styles.topGrid}>

        {/* Left */}
        <section className={styles.agentArea}>
          <AgentCard />
        </section>

        {/* Right */}
        <div className={styles.rightColumn}>

          <section className={styles.modeArea}>
            <BattleModes />
          </section>

          <section className={styles.joinArea}>
            <JoinPrivateRoom />
          </section>

        </div>

      </section>

      {/* Full Width Battle Pass */}
      <section className={styles.passArea}>
        <BattlePass />
      </section>

    </main>
  );
}