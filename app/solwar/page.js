"use client";

import HeroSection from "@/components/SolWarComp/HeroSection/HeroSection";
import StatsSection from "@/components/SolWarComp/StatsSection/StatsSection";
import BattleModes from "@/components/SolWarComp/BattleMode/BattleMode";
import AgentCard from "@/components/DashboardComp/AgentCard/AgentCard";
import BattleButton from "@/components/DashboardComp/BattleButton/BattleButton";
import BattlePass from "@/components/SolWarComp/BattlePass/BattlePass";
import CTASection from "@/components/SolWarComp/CTA/CTASection";

import styles from "./Solwar.module.css";

export default function SolWarPage() {
  return (
    <div className={styles.solwarPage}>

      <section className={styles.heroSection}>
        <HeroSection />
      </section>

      <section className={styles.statsSection}>
        <StatsSection />
      </section>

      <section className={styles.agentSection}>
        <AgentCard />
      </section>

      <section className={styles.battleButtonSection}>
        <BattleButton>
          START SOL WAR
        </BattleButton>
      </section>

      <section className={styles.battleModesSection}>
        <BattleModes />
      </section>

      <section className={styles.battlePassSection}>
        <BattlePass />
      </section>

      <section className={styles.ctaSection}>
        <CTASection />
      </section>

    </div>
  );
}