import "./testseries.css";
import DashboardSidebar from "@/components/DashboardSidebar";
import {
  Search,
  Rocket,
  ShoppingCart,
  LayoutGrid,
  LogOut,
  FlaskConical,
  Calendar,
  BookOpen,
  Trophy,
  CheckCircle2,
  Atom,
  Clock3,
} from "lucide-react";

export default function Marketplace() {
  return (
    <div className="marketplace">
      <DashboardSidebar  />

      {/* MAIN */}
      <main className="main">
        {/* TOPBAR */}
        <header className="topbar">
          <h2>MODULES</h2>

          <div className="top-right">
            <div className="search-box">
              <Search size={16} />
              <input type="text" placeholder="Find series..." />
            </div>
          </div>
        </header>

        {/* HERO */}
        <section className="hero">
          <div>
            <h1>Module Marketplace</h1>

            <p>
              Acquire specialized test series to boost your tactical readiness.
            </p>
          </div>

          <div className="tabs">
            <button className="active-tab">JEE</button>
            <button>NEET</button>
            <button>FOUNDATION</button>
            <button>MY MODULES</button>
          </div>
        </section>

        {/* JEE */}
        <section className="section">
          <div className="section-title">
            <div className="line"></div>

            <h3>JEE MAINS & ADVANCED</h3>

            <span>PHYSICS, CHEM, MATH</span>
          </div>

          <div className="card-grid">
            {/* CARD 1 */}
            <div className="card">
              <div className="card-image">
                <img
                  src="https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=1200"
                  alt=""
                />

                <div className="badge">FULL SYLLABUS</div>
              </div>

              <div className="card-body">
                <h2>Warp-Speed JEE 2024</h2>

                <p>
                  Complete 30-test series covering high-yield patterns for JEE
                  Mains Session 2.
                </p>

                <div className="meta">
                  <span>
                    <BookOpen size={14} />
                    30 Tests
                  </span>

                  <span>
                    <Calendar size={14} />1 Year Validity
                  </span>
                </div>

                <div className="bottom">
                  <div>
                    <small>INVESTMENT</small>
                    <h4>1,200 SOL</h4>
                  </div>

                  <button>UNLOCK</button>
                </div>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="card active-card">
              <div className="card-image">
                <img
                  src="https://images.unsplash.com/photo-1517976547714-720226b864c1?q=80&w=1200"
                  alt=""
                />

                <div className="badge yellow">ACTIVE</div>
              </div>

              <div className="card-body">
                <h2>Advanced Physics Prime</h2>

                <p>
                  Deep-dive simulations for JEE Advanced level mechanics and
                  electromagnetism.
                </p>

                <div className="meta">
                  <span>
                    <Atom size={14} />
                    12/15 Completed
                  </span>

                  <span>
                    <Clock3 size={14} />
                    Ends in 45d
                  </span>
                </div>

                <button className="full-btn">
                  RESUME TACTICALS
                </button>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="card">
              <div className="placeholder">
                <FlaskConical size={65} />
              </div>

              <div className="card-body">
                <div className="badge">CHAPTER-WISE</div>

                <h2>Organic Bio-Synthesis</h2>

                <p>
                  Targeted chemistry module for JEE Organic sections with 2500+
                  Practice Nodes.
                </p>

                <div className="meta">
                  <span>
                    <BookOpen size={14} />
                    50 Modules
                  </span>

                  <span>
                    <Calendar size={14} />
                    Life Validity
                  </span>
                </div>

                <div className="bottom">
                  <div>
                    <small>INVESTMENT</small>
                    <h4>850 SOL</h4>
                  </div>

                  <button>UNLOCK</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NEET */}
        <section className="section">
          <div className="section-title green">
            <div className="line"></div>

            <h3>NEET MEDICAL CORPS</h3>

            <span>PHYSICS, CHEM, BIOLOGY</span>
          </div>

          <div className="neet-grid">
            {/* LEFT */}
            <div className="card">
              <div className="card-image">
                <img
                  src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1200"
                  alt=""
                />

                <div className="badge">BIOLOGY FOCUS</div>
              </div>

              <div className="card-body">
                <h2>DNA-Prime NEET Series</h2>

                <p>
                  NCERT-aligned tactical drills for ultimate biological
                  supremacy in NEET aspirants.
                </p>

                <div className="meta">
                  <span>
                    <BookOpen size={14} />
                    45 Tests
                  </span>

                  <span>
                    <Calendar size={14} />
                    Ends June 2024
                  </span>
                </div>

                <div className="bottom">
                  <div>
                    <small>INVESTMENT</small>
                    <h4>1,500 SOL</h4>
                  </div>

                  <button className="green-btn">
                    BUY MODULE
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="tactical-card">
              <div className="mini-icon">
                <FlaskConical size={22} />
              </div>

              <div className="popular">POPULAR</div>

              <h2>NEET Physics Tactical</h2>

              <p>
                Mastering conceptual problems for medical aspirants. Simplified
                derivations.
              </p>

              <div className="info">
                <div>
                  <small>Total Tests</small>
                  <h4>20 Full-Length</h4>
                </div>

                <div>
                  <small>Subject Focus</small>
                  <h4>Physics</h4>
                </div>
              </div>

              <div className="bottom">
                <div>
                  <small>INVESTMENT</small>
                  <h4>900 SOL</h4>
                </div>

                <button>DETAILS</button>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats">
          <div className="stat">
            <BookOpen />

            <div>
              <small>PURCHASED</small>
              <h3>04</h3>
            </div>
          </div>

          <div className="stat">
            <Trophy />

            <div>
              <small>AVG. ACCURACY</small>
              <h3>78%</h3>
            </div>
          </div>

          <div className="stat">
            <CheckCircle2 />

            <div>
              <small>TESTS TAKEN</small>
              <h3>156</h3>
            </div>
          </div>

          <div className="stat">
            <Rocket />

            <div>
              <small>SECTOR RANK</small>
              <h3>#42</h3>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}