"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import DashboardSidebar from "@/components/DashboardSidebar";
import SquadSection from "@/components/DashboardComp/SquadSection/SquadSection";
import HeroSection from "@/components/SolWarComp/HeroSection/HeroSection";
import MatchPanel from "@/components/SolWarComp/MatchPanel/MatchPanel";
import ModeSection from "@/components/SolWarComp/ModeSection/ModeSection";

import { modes } from "@/components/SolWarComp/data/modes";

import styles from "./Solwar.module.css";

export default function SolwarPage() {
  const router = useRouter();

  const [selectedMode, setSelectedMode] =
    useState("Solo 1v1");

  const [searching, setSearching] =
    useState(false);

  const handleSearch = () => {
    setSearching(true);

    setTimeout(() => {
      router.push(
        `/solwar/matchmaking?mode=${encodeURIComponent(
          selectedMode
        )}`
      );
    }, 2000);
  };

  return (
    <div className={styles.layout}>
      <DashboardSidebar active="solwar" />

      <main className={styles.main}>
        <HeroSection />

        <ModeSection
          modes={modes}
          selectedMode={selectedMode}
          setSelectedMode={setSelectedMode}
        />
        <SquadSection />
        <MatchPanel
          searching={searching}
          selectedMode={selectedMode}
          handleSearch={handleSearch}
        />

      </main>
    </div>
  );
}