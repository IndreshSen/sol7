import PrepArena from "@/components/SatComp/PrepArena/PrepArena";
import AgentCard from "@/components/DashboardComp/AgentCard/AgentCard";
import BattleButton from "@/components/DashboardComp/BattleButton/BattleButton";

import "./Sat.modern.css";

export default function Page() {
    return (
        <div className="pageLayout">
            <div className="leftPanel">
                <AgentCard />
                <BattleButton />
            </div>

            <div className="rightPanel">
                <PrepArena />
            </div>
        </div>
    );
}