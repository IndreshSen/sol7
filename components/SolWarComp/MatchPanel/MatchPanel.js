import AgentCard from "@/components/DashboardComp/AgentCard/AgentCard";
import BattleButton from "@/components/DashboardComp/BattleButton/BattleButton";
import styles from "./MatchPanel.module.css";

export default function MatchPanel({
    searching,
    selectedMode,
    handleSearch,
}) {
    return (
        <section className={styles.matchPanel}>


            <AgentCard />

            <h2>
                {searching
                    ? "Searching Opponent..."
                    : "Ready for Opponent"}
            </h2>

            <BattleButton
                onClick={handleSearch}
                disabled={searching}
            >
                {searching ? "Searching..." : "Start Search"}
            </BattleButton>
        </section>
    );
}