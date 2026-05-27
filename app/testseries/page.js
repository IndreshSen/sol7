import "./testseries.css";
import DashboardSidebar from "@/components/DashboardSidebar";

import {
  Search,
  Calendar,
  BookOpen,
  Trophy,
  CheckCircle2,
  Rocket,
  Clock3,
  Atom,
  FlaskConical,
} from "lucide-react";

export default function Marketplace() {
  return (
    <div className="marketplace">
      <DashboardSidebar />

      <main className="main">
        {/* TOPBAR */}
        <header className="topbar">
          <div>
            <h2>TEST SERIES</h2>

            <p className="top-subtitle">
              India's #1 JEE & NEET Test Platform
            </p>
          </div>

          <div className="top-right">
            <div className="search-box">
              <Search size={16} />

              <input
                type="text"
                placeholder="Search JEE/NEET test series..."
              />
            </div>
          </div>
        </header>

        {/* HERO */}
        <section className="hero">
          <div>
            <h1 className="main-title">
              Crack JEE & NEET with India's Best Test Series
            </h1>

            <p className="subtitle">
              Kota-level preparation with real exam pattern, AI analysis,
              detailed solutions & AIR ranking system.
            </p>

            <div className="hero-stats">
              {/* <div>
                <h3>25K+</h3>
                <span>Students</span>
              </div>

              <div>
                <h3>500+</h3>
                <span>Mock Tests</span>
              </div>

              <div>
                <h3>98%</h3>
                <span>Success Rate</span>
              </div> */}
            </div>
          </div>

          <div className="tabs">
            <button className="active-tab">JEE</button>
            <button>NEET</button>
            <button>FOUNDATION</button>
            <button>MY COURSES</button>
          </div>
        </section>

        {/* JEE */}
        <section className="section">
          <div className="section-title">
            <div className="line"></div>

            <h3>TOP JEE TEST SERIES</h3>

            <span>Physics • Chemistry • Maths</span>
          </div>

          <div className="card-grid">
            {/* CARD 1 */}
            <div className="card">
              <div className="card-image">
                <img
                  src="https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=1200"
                  alt=""
                />

                <div className="badge">FULL SYLLABUS</div>

                <div className="offer-tag">40% OFF</div>
              </div>

              <div className="card-body">
                <h2>JEE Advanced Rank Booster</h2>

                <p>
                  Latest JEE Advanced pattern based full syllabus test series
                  with Kota faculty analysis.
                </p>

                <div className="meta">
                  <span>
                    <BookOpen size={14} />
                    120+ Tests
                  </span>

                  <span>
                    <Calendar size={14} />
                    1 Year Access
                  </span>
                </div>

                <div className="student-count">
                  25K+ Students Enrolled
                </div>

                <div className="bottom">
                  <div>
                    <small>PRICE</small>

                    <h4>₹2,999</h4>
                  </div>

                  <button className="buy-btn">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="card active-card">
              <div className="card-image">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200"
                  alt=""
                />

                <div className="badge yellow">BESTSELLER</div>
              </div>

              <div className="card-body">
                <h2>JEE Main Crash Series</h2>

                <p>
                  Full mock tests + chapter-wise practice with percentile
                  prediction & AI report.
                </p>

                <div className="meta">
                  <span>
                    <Trophy size={14} />
                    AIR Ranking
                  </span>

                  <span>
                    <Clock3 size={14} />
                    Live Tests
                  </span>
                </div>

                <div className="student-count">
                  18K+ Students Enrolled
                </div>

                <button className="full-btn">
                  Start Learning
                </button>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="card">
              <div className="placeholder">
                <FlaskConical size={65} />
              </div>

              <div className="card-body">
                <h2>Organic Chemistry Mastery</h2>

                <p>
                  Detailed reaction mechanisms, PYQs & high-level JEE Advanced
                  problems.
                </p>

                <div className="meta">
                  <span>
                    <BookOpen size={14} />
                    50 Modules
                  </span>

                  <span>
                    <Calendar size={14} />
                    Lifetime Access
                  </span>
                </div>

                <div className="student-count">
                  12K+ Students Enrolled
                </div>

                <div className="bottom">
                  <div>
                    <small>PRICE</small>

                    <h4>₹1,499</h4>
                  </div>

                  <button className="buy-btn">
                    Enroll
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NEET */}
        <section className="section">
          <div className="section-title green">
            <div className="line"></div>

            <h3>TOP NEET TEST SERIES</h3>

            <span>Physics • Chemistry • Biology</span>
          </div>

          <div className="card-grid">
            {/* CARD */}
            <div className="card">
              <div className="card-image">
                <img
                  src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1200"
                  alt=""
                />

                <div className="badge">BIOLOGY FOCUS</div>

                <div className="offer-tag">POPULAR</div>
              </div>

              <div className="card-body">
                <h2>NEET Elite Test Pack</h2>

                <p>
                  NCERT based NEET preparation with detailed biology diagrams &
                  full mock analysis.
                </p>

                <div className="meta">
                  <span>
                    <BookOpen size={14} />
                    80 Tests
                  </span>

                  <span>
                    <Calendar size={14} />
                    12 Months
                  </span>
                </div>

                <div className="student-count">
                  30K+ Students Enrolled
                </div>

                <div className="bottom">
                  <div>
                    <small>PRICE</small>

                    <h4>₹3,499</h4>
                  </div>

                  <button className="green-btn">
                    Buy Course
                  </button>
                </div>
              </div>
            </div>

            {/* CARD */}
            <div className="card">
              <div className="card-image">
                <img
                  src="https://images.unsplash.com/photo-1579165466741-7f35e4755183?q=80&w=1200"
                  alt=""
                />

                <div className="badge yellow">TRENDING</div>
              </div>

              <div className="card-body">
                <h2>NEET Physics Tactical</h2>

                <p>
                  Conceptual NEET Physics with derivation shortcuts & previous
                  year paper practice.
                </p>

                <div className="meta">
                  <span>
                    <Atom size={14} />
                    20 Full Tests
                  </span>

                  <span>
                    <CheckCircle2 size={14} />
                    AI Analysis
                  </span>
                </div>

                <div className="student-count">
                  15K+ Students Enrolled
                </div>

                <div className="bottom">
                  <div>
                    <small>PRICE</small>

                    <h4>₹999</h4>
                  </div>

                  <button className="buy-btn">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats">
          <div className="stat">
            <BookOpen />

            <div>
              <small>COURSES PURCHASED</small>
              <h3>08</h3>
            </div>
          </div>

          <div className="stat">
            <Trophy />

            <div>
              <small>AVERAGE ACCURACY</small>
              <h3>82%</h3>
            </div>
          </div>

          <div className="stat">
            <CheckCircle2 />

            <div>
              <small>TESTS COMPLETED</small>
              <h3>156</h3>
            </div>
          </div>

          <div className="stat">
            <Rocket />

            <div>
              <small>ALL INDIA RANK</small>
              <h3>#42</h3>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}