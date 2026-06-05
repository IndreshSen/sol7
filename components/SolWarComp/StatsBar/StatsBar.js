import './StatsBar.css';

export default function StatsBar() {
    return (
        <section className="stats-bar-container">
            <div className="stats-grid">

                {/* 1. Active Players */}
                <div className="stat-item">
                    <span className="stat-number">15,420+</span>
                    <p className="stat-label">Active Players</p>
                </div>

                {/* 2. Live Battles */}
                <div className="stat-item border-center">
                    <span className="stat-number">1,240</span>
                    <p className="stat-label">Live Battles</p>
                </div>

                {/* 3. Top Win Streak */}
                <div className="stat-item">
                    <span className="stat-number highlight-gold">42</span>
                    <p className="stat-label">Top Win Streak</p>
                </div>

            </div>
        </section>
    );
}