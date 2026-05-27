import "./Doubt.css";
import DashboardSidebar from "@/components/DashboardSidebar";
import {
  Bell,
  Send,
  MessageSquare,
  Video,
  Upload,
  Globe,
} from "lucide-react";

export default function TacticalHub() {
  return (
    <div className="app">
     <DashboardSidebar  />
      {/* Sidebar */}
      {/* <aside className="sidebar">
        <div>
          <h2 className="logo">Solaris Hub</h2>

          <div className="sector">
            <h3>Fleet Command</h3>
            <p>SECTOR 7-G</p>
          </div>

          <nav className="menu">
            <button>Command Deck</button>
            <button className="active">Tactical Hub</button>
            <button>Star Map</button>
          </nav>
        </div>

        <button className="deploy-btn">DEPLOY SQUAD</button>
      </aside> */}

      {/* Main */}
      <main className="main">
        {/* Topbar */}
        <header className="topbar">
          <div className="tabs">
            <button className="tab active">Tactical Hub</button>
            <button className="tab">Command Deck</button>
            <button className="tab">Star Map</button>
          </div>
        </header>

        {/* Section 1 */}
        <section className="section">
          <div className="section-title">
            <span>01</span>
            <div>
              <h3>Mission Intel & Doubt Submission</h3>
              <p>
                Define the tactical anomaly or upload mission logs for quantum
                processing.
              </p>
            </div>
          </div>

          <div className="card">
            <label>TACTICAL QUERY DESCRIPTION</label>

            <textarea placeholder="Commander, describe the tactical doubt or anomaly encountered in Sector 7-G..." />

            <div className="actions">
              <button>
                <Upload size={16} />
                Upload Mission Logs
              </button>

              <button>
                <Globe size={16} />
                Link Star Map Data
              </button>
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section className="section">
          <div className="section-title">
            <span>02</span>
            <div>
              <h3>Tactical Mentor Matchmaking</h3>
              <p>
                Select an available intelligence officer specialized in your
                sector's anomaly.
              </p>
            </div>
          </div>

          <div className="mentor-grid">
            <div className="mentor-card active-card">
              <img
                src="https://i.pravatar.cc/80?img=12"
                alt=""
                className="mentor-img"
              />

              <div>
                <h4>Dr. Elena Vance</h4>
                <p>Quantum Physics</p>
                <small>
                  Expert in multi-dimensional flux and Sub-Level 4 containment
                  breaches.
                </small>
              </div>

              <button>SELECT OFFICER</button>
            </div>

            <div className="mentor-card disabled">
              <img
                src="https://i.pravatar.cc/80?img=15"
                alt=""
                className="mentor-img"
              />

              <div>
                <h4>Cmdr. Silas Thorne</h4>
                <p>MOLECULAR BIO</p>
                <small>IN TACTICAL SESSION (12M)</small>
              </div>

              <button disabled>OFFICER BUSY</button>
            </div>

            <div className="mentor-card">
              <img
                src="https://i.pravatar.cc/80?img=30"
                alt=""
                className="mentor-img"
              />

              <div>
                <h4>Master Lyra Sun</h4>
                <p>ASTROPHYSICS</p>
                <small>
                  Specialist in deep-space gravitational anomalies.
                </small>
              </div>

              <button>SELECT OFFICER</button>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="section">
          <div className="section-title">
            <span>03</span>
            <div>
              <h3>Connection Configuration</h3>
              <p>
                Establish the protocol for tactical data transmission.
              </p>
            </div>
          </div>

          <div className="config-grid">
            <div className="config-card selected">
              <MessageSquare size={28} />
              <div>
                <h4>Encrypted Chat Briefing</h4>
                <p>
                  Low-latency text communication via Alpha-Zero encryption
                  channels.
                </p>
              </div>
            </div>

            <div className="config-card">
              <Video size={28} />
              <div>
                <h4>High-Bandwidth Video Call</h4>
                <p>
                  Real-time visual briefing with holographic data overlays.
                </p>
              </div>
            </div>
          </div>

          <button className="connect-btn">ESTABLISH CONNECTION</button>
        </section>

        {/* Chat Section */}
        <section className="section">
          <div className="section-title">
            <span>04</span>
            <div>
              <h3>Active Resolution Node</h3>
              <p>
                Engagement terminal active. Awaiting mentor feedback.
              </p>
            </div>
          </div>

          <div className="chat-box">
            <div className="chat-header">
              <div className="chat-user">
                <img
                  src="https://i.pravatar.cc/40?img=12"
                  alt=""
                  className="avatar"
                />
                <div>
                  <h4>Dr. Elena Vance</h4>
                  <small>ENCRYPTED: 77-ALPHA-8</small>
                </div>
              </div>
            </div>

            <div className="chat-body">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
                alt=""
                className="chat-image"
              />

              <div className="messages">
                <div className="msg received">
                  Commander, the quantum flux data you uploaded suggests a
                  critical instability.
                </div>

                <div className="msg sent">
                  Acknowledged. Preparing flux coil recalibration sequence.
                </div>
              </div>
            </div>

            <div className="chat-input">
              <input placeholder="Type tactical message..." />
              <button>
                <Send size={18} />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}