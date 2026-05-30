import React from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import "./battleground.css";

const SolarisHub = () => {
  return (
    <div className="app">
    <DashboardSidebar active="battleground" />
    
      {/* Sidebar */}
      {/* <aside className="sidebar">
        <h1 className="logo">SOLARIS HUB</h1>

        <div className="profile-box">
          <div className="profile-icon">⚙</div>
          <div>
            <h3>SOLARIS OS</h3>
            <p>SECTOR 7 ACTIVE</p>
          </div>
        </div>

        <nav className="menu">
          <button>Dashboard</button>
          <button className="active">Battleground</button>
          <button>Armory</button>
          <button>Squads</button>
          <button>Intel</button>
        </nav>

        <button className="deploy-btn">DEPLOY NOW</button>

        <div className="bottom-links">
          <p>Support</p>
          <p>Logs</p>
        </div>
      </aside> */}

      {/* Main */}
      <main className="main">
        {/* Hero */}
        <section className="hero">
          <div className="hero-overlay">
            <span className="live-tag">GLOBAL TOURNAMENT LIVE</span>

            <h1>
              Solaris Open: Sector 7-B <br /> Breach
            </h1>

            <p>
              Compete against the galaxy's finest commanders in the
              Quantum Flux zone. Top 10 squads earn Legendary Tier
              armory unlocks.
            </p>
          </div>

          <div className="countdown-box">
            <h4>BREACH COMMENCING IN</h4>

            <div className="timer">
              <div>
                <span>04</span>
                <p>HRS</p>
              </div>
              <div>
                <span>22</span>
                <p>MIN</p>
              </div>
              <div>
                <span>59</span>
                <p>SEC</p>
              </div>
            </div>

            <button>DEPLOY TO SECTOR 7-B</button>
          </div>
        </section>

        {/* Content */}
        <div className="content-grid">
          {/* Left */}
          <section className="zones">
            <h2>Active War Zones</h2>

            <div className="cards">
              <div className="card">
                <img
                  src="https://images.unsplash.com/photo-1520034475321-cbe63696469a?q=80&w=1200"
                  alt=""
                />
                <div className="card-content">
                  <h3>Quantum Mechanics Arena</h3>
                  <p>Sector: NE-14 | Phase Shift Combat</p>
                  <div className="card-footer">
                    <span>142 Active</span>
                    <span>2,500 SOL</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <img
                  src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1200"
                  alt=""
                />
                <div className="card-content">
                  <h3>Organic Synthesis Front</h3>
                  <p>Sector: SW-02 | Resource Gathering</p>
                  <div className="card-footer">
                    <span>89 Active</span>
                    <span>1,200 SOL</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <img
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200"
                  alt=""
                />
                <div className="card-content">
                  <h3>Void Descent</h3>
                  <p>Sector: 00-00 | Unknown Hazards</p>
                  <div className="card-footer">
                    <span>12 Active</span>
                    <span>10,000 SOL</span>
                  </div>
                </div>
              </div>

              <div className="discover-card">
                <h3>Discover New Sectors</h3>
                <p>
                  Complete Academy Level 5 to unlock the Asteroid Belt
                  and Dark Matter Refinery zones.
                </p>

                <button>ACCESS ACADEMY →</button>
              </div>
            </div>
          </section>

          {/* Right */}
          <aside className="leaderboard">
            <h2>Live Skirmishes</h2>

            <div className="player">
              <div>
                <h3>Commander Shadow</h3>
                <p>Sector 7-B Breach</p>
              </div>
              <span>+1,240 pts</span>
            </div>

            <div className="player">
              <div>
                <h3>Viper Prime</h3>
                <p>Void Descent</p>
              </div>
              <span>+450 pts</span>
            </div>

            <div className="player">
              <div>
                <h3>Ares_X</h3>
                <p>Quantum Arena</p>
              </div>
              <span>+890 pts</span>
            </div>

            <div className="terminal">
              <p>[19:20] Commander Ares requesting backup...</p>
              <p>[19:20] Protocol Omega initialized...</p>
              <p>[19:20] Sector 7-B heat levels rising...</p>
              <p>[SYSTEM] Satellite link established...</p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default SolarisHub;
