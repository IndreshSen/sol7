"use client";

import React from "react";
import { useRouter } from "next/navigation";
import DashboardSidebar from "@/components/DashboardSidebar";
import SearchField from "@/components/s/SearchField/SearchField";
import "../dashboard/Dashboard.css";
import "./quiz.css";

export default function QuizPage() {
  const router = useRouter();

  return (
    <div className="dashboard">
      {/* Reuse DashboardSidebar so navigation works and looks consistent! */}
      <DashboardSidebar active="quiz" />

      <main className="main">
        {/* TOPBAR */}
        <div className="topbar">
          <div className="topbar-title-section">
            <h1>Quiz Center</h1>
            <p className="subtitle">Deploy your knowledge in tactical academic simulations</p>
          </div>
          <SearchField
            className="search-box"
            icon={false}
            placeholder="Search mission database..."
          />
        </div>

        {/* HERO */}
        <section className="hero-section">
          <div className="hero-left">
            <div className="priority-badge">⚡ PRIORITY OBJECTIVE</div>
            <h2>NEET Mastery: <br />Molecular <br />Biology</h2>
            <p>
              Master the intricacies of DNA replication, transcription,
              and translation in this high-stakes tactical simulation.
            </p>
            <div className="hero-buttons">
              <button className="yellow-btn" onClick={() => router.push("/reel")}>
                START MISSION 🚀
              </button>
              <button className="outline-btn">VIEW BRIEFING</button>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69"
            alt="DNA"
            className="dna-image"
          />
        </section>

        {/* SUBJECTS */}
        <section className="subjects-section">
          <div className="section-title">
            <h2>Subject Command</h2>
            <p>See All Sectors</p>
          </div>
          <div className="subjects-grid">
            <div className="subject-card active-card">
              <h3>Physics</h3>
              <p>Progress</p>
              <div className="progress">
                <div className="progress-fill" style={{ width: "65%" }}></div>
              </div>
              <span className="percent">65%</span>
            </div>
            <div className="subject-card">
              <h3>Chemistry</h3>
              <p>Progress</p>
              <div className="progress">
                <div className="progress-fill" style={{ width: "42%" }}></div>
              </div>
              <span className="percent">42%</span>
            </div>
            <div className="subject-card yellow-card">
              <h3>Biology</h3>
              <p>Progress</p>
              <div className="progress">
                <div className="progress-fill" style={{ width: "88%" }}></div>
              </div>
              <span className="percent">88%</span>
            </div>
            <div className="subject-card">
              <h3>Maths</h3>
              <p>Progress</p>
              <div className="progress">
                <div className="progress-fill" style={{ width: "30%" }}></div>
              </div>
              <span className="percent">30%</span>
            </div>
          </div>
        </section>

        {/* QUIZ SECTION (Missions) */}
        <section className="quiz-section">
          <div className="quiz-section-header">
            <h2>Quiz Missions</h2>
            <p>Explore All</p>
          </div>

          <div className="quiz-grid">
            {/* CARD 1 */}
            <div className="quiz-card-ui">
              <img
                src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69"
                alt="NEET molecular biology"
                className="quiz-thumb"
              />
              <div className="quiz-overlay"></div>
              <div className="quiz-content-ui">
                <div className="quiz-badge">⚡ Elite Biology</div>
                <h3 className="quiz-title">NEET Molecular Biology</h3>
                <p className="quiz-desc">
                  Master DNA replication, genetics, transcription and high-level NEET concepts.
                </p>
                <div className="quiz-stats">
                  <div className="quiz-stat">
                    <span>Questions</span>
                    <strong>120+</strong>
                  </div>
                  <div className="quiz-stat">
                    <span>Players</span>
                    <strong>24k</strong>
                  </div>
                  <div className="quiz-stat">
                    <span>Difficulty</span>
                    <strong>Hard</strong>
                  </div>
                </div>
                <div className="quiz-actions">
                  <button className="start-btn" onClick={() => router.push("/reel")}>
                    Start Mission
                  </button>
                  <button className="preview-btn">▶</button>
                </div>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="quiz-card-ui">
              <img
                src="https://images.unsplash.com/photo-1507413245164-6160d8298b31"
                alt="physics mechanics rapid fire"
                className="quiz-thumb"
              />
              <div className="quiz-overlay"></div>
              <div className="quiz-content-ui">
                <div className="quiz-badge">🚀 Physics Arena</div>
                <h3 className="quiz-title">Mechanics Rapid Fire</h3>
                <p className="quiz-desc">
                  Fast-paced challenge based on motion, laws of motion and numericals.
                </p>
                <div className="quiz-stats">
                  <div className="quiz-stat">
                    <span>Questions</span>
                    <strong>90+</strong>
                  </div>
                  <div className="quiz-stat">
                    <span>Players</span>
                    <strong>18k</strong>
                  </div>
                  <div className="quiz-stat">
                    <span>Difficulty</span>
                    <strong>Medium</strong>
                  </div>
                </div>
                <div className="quiz-actions">
                  <button className="start-btn" onClick={() => router.push("/reel")}>
                    Start Mission
                  </button>
                  <button className="preview-btn">▶</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
