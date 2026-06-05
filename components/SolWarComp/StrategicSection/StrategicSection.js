import './StrategicSection.css';

export default function StrategicSection() {
    // Elite Commandos (Leaderboard) का डेटा
    const leaders = [
        { rank: "#1", name: "CYBER_DUKE", level: "LEVEL 99", sol: "15.4K SOL", active: true },
        { rank: "#2", name: "NEON_REBEL", level: "LEVEL 88", sol: "12.2K SOL", active: false },
        { rank: "#3", name: "QUANTUM_QUIZ", level: "LEVEL 80", sol: "9.6K SOL", active: false },
        { rank: "#4", name: "VOID_WALKER", level: "LEVEL 75", sol: "7.1K SOL", active: false },
    ];

    // Live Activity फ़ीड
    const activities = [
        { id: 1, text: "Xenon_7 just won", highlight: "250 SOL", context: "in Direct Combat." },
        { id: 2, text: "Nexa_Prime reached", highlight: "Level 50.", context: "" },
        { id: 3, text: "Z_Hunter started a", highlight: "Private Duel.", context: "" },
    ];

    return (
        <section className="strategic-container">

            {/* LEFT COLUMN: Advantages + Operational Protocols */}
            <div className="strategic-left-col">

                {/* BLOCK 1: Strategic Advantages */}
                <div className="strategic-panel">
                    <h3 className="panel-title">STRATEGIC ADVANTAGES</h3>
                    <div className="advantages-grid">
                        <div className="advantage-item">
                            <span className="adv-icon">⚡</span>
                            <h4>ZERO LATENCY</h4>
                            <p>Sub-100ms matchmaking for perfectly synced competitive play.</p>
                        </div>
                        <div className="advantage-item">
                            <span className="adv-icon">🧠</span>
                            <h4>AI TRAINING</h4>
                            <p>Adaptive difficulty bots that learn and counter your playstyle.</p>
                        </div>
                        <div className="advantage-item">
                            <span className="adv-icon">📊</span>
                            <h4>LIVE METRICS</h4>
                            <p>Deep analytical tracking of your seasonal performance.</p>
                        </div>
                    </div>
                </div>

                {/* BLOCK 2: Operational Protocol */}
                <div className="strategic-panel">
                    <h3 className="panel-title">OPERATIONAL PROTOCOL</h3>
                    <div className="protocol-steps">
                        <div className="step-item">
                            <div className="step-circle">1</div>
                            <span>JOIN ARENA</span>
                        </div>
                        <div className="protocol-line"></div>
                        <div className="step-item">
                            <div className="step-circle">2</div>
                            <span>BATTLE RIVALS</span>
                        </div>
                        <div className="protocol-line"></div>
                        <div className="step-item active-step">
                            <div className="step-circle">3</div>
                            <span>CLAIM POT</span>
                        </div>
                        <div className="protocol-line"></div>
                        <div className="step-item">
                            <div className="step-circle">4</div>
                            <span>RANK UP</span>
                        </div>
                    </div>
                </div>

            </div>

            {/* RIGHT COLUMN: Leaderboard + Live Feed */}
            <div className="strategic-right-col">

                {/* BLOCK 3: Elite Commandos (Leaderboard) */}
                <div className="strategic-panel leaderboard-panel">
                    <div className="leaderboard-header">
                        <h3 className="panel-title">ELITE COMMANDOS</h3>
                        <span className="trophy-icon">🏆</span>
                    </div>
                    <div className="leaderboard-list">
                        {leaders.map((player, index) => (
                            <div key={index} className={`leader-row ${player.active ? 'top-player' : ''}`}>
                                <span className="leader-rank">{player.rank}</span>
                                <div className="leader-info">
                                    <span className="leader-name">{player.name}</span>
                                    <span className="leader-meta">{player.level} | {player.sol}</span>
                                </div>
                                {player.active && <span className="active-dot">●</span>}
                            </div>
                        ))}
                    </div>
                    <button className="btn-view-all">VIEW ALL PLAYERS</button>
                </div>

                {/* BLOCK 4: Live Activity */}
                <div className="strategic-panel activity-panel">
                    <div className="activity-header">
                        <span className="live-indicator"></span>
                        <span className="activity-title">LIVE ACTIVITY</span>
                    </div>
                    <div className="activity-list">
                        {activities.map((act) => (
                            <div key={act.id} className="activity-row">
                                <p>
                                    {act.text} <strong className="glow-text">{act.highlight}</strong> {act.context}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        </section>
    );
}