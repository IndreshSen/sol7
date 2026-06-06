"use client";
import AgentCard from "@/components/DashboardComp/AgentCard/AgentCard";
import FriendsList from "@/components/DashboardComp/FriendsList/FriendsList";
import MissionCard from "@/components/DashboardComp/MissionCard/MissionCard";
import LeaderboardCard from "@/components/DashboardComp/LeaderboardCard/LeaderboardCard";
import BattleButton from "@/components/DashboardComp/BattleButton/BattleButton";
import TeamCards from "@/components/DashboardComp/TeamCards/TeamCards";

import styles from "./Dashboard.module.css";

export default function DashboardPage() {
  return (
    <div className={styles.dashboard}>

      <main className={styles.main}>
        <div className={styles.contentGrid}>

          <div className={styles.centerPanel}>
            <AgentCard />
          </div>

          <div className={styles.rightPanel}>
            <FriendsList />
            <MissionCard />
            <LeaderboardCard />
          </div>

          <div className={styles.bottomPanel}>
            <TeamCards />
            <BattleButton />

          </div>

        </div>
      </main>
    </div>
  );
}