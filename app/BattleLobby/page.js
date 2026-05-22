import DashboardSidebar from "@/components/DashboardSidebar";
import "../dashboard/Dashboard.css";
import "./BattleLobby.css";

const battleModes = [
  { label: "Solo 1v1", detail: "Fast head-to-head battle" },
  { label: "Duo 2v2", detail: "Team up with a friend" },
  { label: "Squad 4v4", detail: "Group challenge" },
  { label: "Mega 8v8", detail: "Large room battle" },
];

const objectives = [
  {
    title: "NEET Ranker",
    type: "Premium",
    description: "High-difficulty Biology and Chemistry modules.",
  },
  {
    title: "Master Chemistry",
    type: "Standard",
    description: "Organic and physical chemistry practice rounds.",
  },
  {
    title: "Physics Ace",
    type: "Standard",
    description: "Mechanics, waves, and electricity battles.",
  },
];

export const metadata = {
  title: "Battle Lobby",
  description: "Join Sol War battles and compete with students on Sol7.",
};

export default function BattleLobby() {
  return (
    <div className="dashboard">
      <DashboardSidebar />

      <main className="battle-lobby">
        <section className="battle-lobby-header">
          <div>
            <span className="battle-lobby-kicker">Sol War</span>
            <h1>Battle Lobby</h1>
            <p>Prepare for high-speed intellectual combat.</p>
          </div>
          <div className="battle-online">
            <span className="battle-online-dot" />
            2.4k Warriors Online
          </div>
        </section>

        <section className="battle-lobby-grid">
          <div className="battle-lobby-stack">
            <article className="battle-card battle-match-card">
            <div className="battle-avatar-row">
              <div className="battle-avatar-main">
                <img src="https://i.pravatar.cc/200?img=13" alt="" />
              </div>
              <div className="battle-empty-circle">+</div>
              <div className="battle-empty-circle">+</div>
            </div>

            <div className="battle-you-badge">YOU</div>
            <h2>Ready for Opponent</h2>
            <p className="battle-scan-text">Choose a mode and start matching.</p>
            <button className="battle-primary-btn" type="button">
              Start Search
            </button>
            </article>

            <article className="battle-card">
            <div className="battle-card-heading">
              <h2>Battle Configuration</h2>
              <span>4 modes</span>
            </div>

            <div className="battle-options-grid">
              {battleModes.map((mode, index) => (
                <button
                  className={`battle-option ${index === 0 ? "battle-option-active" : ""}`}
                  type="button"
                  key={mode.label}
                >
                  <strong>{mode.label}</strong>
                  <span>{mode.detail}</span>
                </button>
              ))}
            </div>
            </article>
          </div>

          <div className="battle-lobby-stack">
            <article className="battle-card">
            <div className="battle-card-heading">
              <h2>Select Objective</h2>
              <span>{objectives.length} objectives</span>
            </div>

            <div className="battle-objective-list">
              {objectives.map((objective) => (
                <div className="battle-objective-item" key={objective.title}>
                  <div className="battle-objective-icon">{objective.title.slice(0, 1)}</div>
                  <div>
                    <h3>{objective.title}</h3>
                    <span>{objective.type}</span>
                    <p>{objective.description}</p>
                  </div>
                </div>
              ))}
            </div>
            </article>

            <article className="battle-card battle-xp-card">
            <span className="battle-xp-tag">Next Milestone</span>
            <h2>Reach Level 50 for exclusive skins</h2>
            <div className="battle-progress-bar">
              <div className="battle-progress-fill" />
            </div>
            <div className="battle-xp-bottom">
              <span>12,400 / 15,000 XP</span>
              <span>80% Complete</span>
            </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
