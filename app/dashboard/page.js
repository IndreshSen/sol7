"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { readLoggedInFromStorage, readStoredUserJson } from "@/lib/authBroadcast";
import DashboardSidebar from "@/components/DashboardSidebar";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import "./Dashboard.css";

const Icon = ({ children, size = 18 }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const Search = ({ size }) => (
  <Icon size={size}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </Icon>
);

const Bell = ({ size }) => (
  <Icon size={size}>
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 7h18s-3 0-3-7" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </Icon>
);

const Swords = ({ size }) => (
  <Icon size={size}>
    <path d="M14.5 17.5 3 6V3h3l11.5 11.5" />
    <path d="m13 19 6-6" />
    <path d="m16 16 4 4" />
    <path d="m19 21 2-2" />
    <path d="M14.5 6.5 18 3h3v3l-3.5 3.5" />
    <path d="m5 14 5 5" />
    <path d="m3 19 2 2" />
  </Icon>
);

const Gamepad2 = ({ size }) => (
  <Icon size={size}>
    <line x1="6" x2="10" y1="11" y2="11" />
    <line x1="8" x2="8" y1="9" y2="13" />
    <line x1="15" x2="15.01" y1="12" y2="12" />
    <line x1="18" x2="18.01" y1="10" y2="10" />
    <path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59l-.5 5A4 4 0 0 0 6.18 18h.32l1.8-2h7.4l1.8 2h.32a4 4 0 0 0 3.98-4.41l-.5-5A4 4 0 0 0 17.32 5Z" />
  </Icon>
);

const Users = ({ size }) => (
  <Icon size={size}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);

const ClipboardList = ({ size }) => (
  <Icon size={size}>
    <rect width="8" height="4" x="8" y="2" rx="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M12 11h4" />
    <path d="M12 16h4" />
    <path d="M8 11h.01" />
    <path d="M8 16h.01" />
  </Icon>
);

const HelpCircle = ({ size }) => (
  <Icon size={size}>
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 1 1 5.82 1c0 2-3 2-3 4" />
    <path d="M12 17h.01" />
  </Icon>
);

const FileText = ({ size }) => (
  <Icon size={size}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
    <path d="M14 2v6h6" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
    <path d="M10 9H8" />
  </Icon>
);

const Clapperboard = ({ size }) => (
  <Icon size={size}>
    <path d="M20.2 6 3 11l-.9-3.1A2 2 0 0 1 3.5 5.4l13.3-3.6A2 2 0 0 1 19.3 3Z" />
    <path d="m6.2 5.3 3.1 3.9" />
    <path d="m12.4 3.7 3.1 4" />
    <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
  </Icon>
);

const MoreVertical = ({ size }) => (
  <Icon size={size}>
    <circle cx="12" cy="12" r="1" />
    <circle cx="12" cy="5" r="1" />
    <circle cx="12" cy="19" r="1" />
  </Icon>
);

function getStoredUserId() {
  const stored = readStoredUserJson();
  return (
    auth?.currentUser?.uid ||
    stored.id ||
    stored.userId ||
    stored.user_id ||
    stored.uid ||
    localStorage.getItem("userId") ||
    localStorage.getItem("user_id") ||
    localStorage.getItem("uid") ||
    localStorage.getItem("id") ||
    ""
  );
}

function hasPositiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

export default function Dashboard() {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAllowed, setIsAllowed] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [dashboardError, setDashboardError] = useState("");

  useEffect(() => {
    const syncDashboardAccess = (firebaseUser = auth?.currentUser ?? null) => {
      const loggedIn = Boolean(firebaseUser) || readLoggedInFromStorage();

      if (!loggedIn) {
        setIsAllowed(false);
        setCheckingAuth(false);
        router.replace("/login");
        return;
      }

      setIsAllowed(true);
      setCheckingAuth(false);
    };

    syncDashboardAccess();

    const unsubAuth = auth
      ? onAuthStateChanged(auth, (user) => syncDashboardAccess(user))
      : () => { };

    const syncFromStorage = () => syncDashboardAccess();
    window.addEventListener("storage", syncFromStorage);
    window.addEventListener("sol7-auth-change", syncFromStorage);
    window.addEventListener("focus", syncFromStorage);

    return () => {
      unsubAuth?.();
      window.removeEventListener("storage", syncFromStorage);
      window.removeEventListener("sol7-auth-change", syncFromStorage);
      window.removeEventListener("focus", syncFromStorage);
    };
  }, [router]);

  useEffect(() => {
    if (!isAllowed) return;

    let cancelled = false;

    async function loadDashboardData() {
      setDashboardLoading(true);
      setDashboardError("");

      try {
        const userId = getStoredUserId();
        const token = localStorage.getItem("token");
        const params = new URLSearchParams();
        if (userId) params.set("userId", userId);

        const response = await fetch(`/api/dashboard?${params.toString()}`, {
          cache: "no-store",
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        if (!response.ok) {
          throw new Error("Dashboard data could not be loaded.");
        }

        const data = await response.json();
        if (!cancelled) setDashboardData(data);
      } catch (error) {
        if (!cancelled) {
          setDashboardError(error.message || "Dashboard data could not be loaded.");
          setDashboardData(null);
        }
      } finally {
        if (!cancelled) setDashboardLoading(false);
      }
    }

    loadDashboardData();

    return () => {
      cancelled = true;
    };
  }, [isAllowed]);

  if (checkingAuth) {
    return (
      <div className="dashboard-auth-state">
        <div className="dashboard-auth-card">Checking your login...</div>
      </div>
    );
  }

  if (!isAllowed) {
    return (
      <div className="dashboard-auth-state">
        <div className="dashboard-auth-card">Redirecting to login...</div>
      </div>
    );
  }

  const stats = dashboardData?.stats || {};
  const arenas = dashboardData?.arenas || [];
  const discussions = dashboardData?.discussions || [];
  const featured = dashboardData?.featured;
  const hasActivity =
    hasPositiveNumber(stats.posts) ||
    hasPositiveNumber(stats.teachers) ||
    hasPositiveNumber(stats.answers);
  const levelLabel = hasPositiveNumber(stats.level) ? `Level ${stats.level}` : "Level syncing";
  const xpLabel = hasPositiveNumber(stats.xp) ? `${stats.xpLabel} XP` : "XP syncing";
  const coinsLabel = hasPositiveNumber(stats.coins)
    ? `${stats.coinsLabel} SolCoins`
    : "SolCoins syncing";

  return (
    <div className="dashboard">
      <DashboardSidebar active="dashboard" />

      <main className="main">
        <div className="topbar glass">
          <div className="search-box">
            <Search size={18} />
            <input type="text" placeholder="Search dashboard..." />
          </div>

          <div className="top-right">
            <div className="top-pill">{levelLabel}</div>
            <div className="top-pill">{xpLabel}</div>
            <div className="top-pill">{coinsLabel}</div>
            <button className="icon-btn" type="button" aria-label="Notifications">
              <Bell size={18} />
            </button>
          </div>
        </div>

        <section className="hero glass">
          <img
            src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1600&auto=format&fit=crop"
            alt=""
            className="hero-bg"
          />
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <div className="live-tag">
              {dashboardLoading ? "Loading dashboard" : "Live dashboard"}
            </div>
            <h2>
              Welcome back:
              <span> your Sol7 hub</span>
            </h2>
            <p>
              {dashboardError
                ? dashboardError
                : hasActivity
                  ? `You have ${stats.posts || 0} community doubts, ${stats.teachers || 0} teachers, and ${stats.answers || 0} answers available right now.`
                  : "Your dashboard is connected. Real activity will appear here as soon as your backend returns feed, teacher, and user stats."}
            </p>
            <div className="hero-buttons">
              <button
                className="primary-btn"
                type="button"
                onClick={() => router.push("/doubt")}
              >
                Ask a Doubt
              </button>
              <button className="secondary-btn" type="button">
                Find Teachers
              </button>
            </div>
          </div>
        </section>

        <div className="content-grid">
          <div className="card glass arena-card">
            <div className="card-top">
              <h3>Active Teachers</h3>
              <span>View All</span>
            </div>

            <div className="arena-grid">
              {arenas.length > 0 ? (
                arenas.map((arena) => (
                  <div className="arena-box" key={arena.id}>
                    <img src={arena.image} alt="" />
                    <h4>{arena.title}</h4>
                    <p>{arena.meta}</p>
                    <div className="progress">
                      <div className="progress-fill" style={{ width: arena.progress }}></div>
                    </div>
                  </div>
                ))
              ) : (
                dashboardLoading ? (
                  <SkeletonLoader count={2} variant="card" aria-label="Loading teachers" />
                ) : (
                  <div className="empty-state">No teachers found yet.</div>
                )
              )}
            </div>
          </div>

          <div className="card glass">
            <div className="card-top">
              <h3>Trending Discussions</h3>
            </div>

            <div className="discussion">
              {discussions.length > 0 ? (
                discussions.map((discussion) => (
                  <div className="discussion-item" key={discussion.id}>
                    <h4>{discussion.title}</h4>
                    <span>{discussion.meta}</span>
                  </div>
                ))
              ) : (
                dashboardLoading ? (
                  <SkeletonLoader count={3} variant="list" aria-label="Loading discussions" />
                ) : (
                  <div className="empty-state">No discussions found yet.</div>
                )
              )}
            </div>

            <button className="forum-btn" type="button">
              Go to Forum
            </button>
          </div>

          <div className="card glass reel-card">
            <div className="card-top">
              <h3>Latest Highlight</h3>
              <MoreVertical size={18} />
            </div>

            <img
              src={
                featured?.image ||
                "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?q=80&w=1200"
              }
              alt=""
              className="reel-img"
            />

            <div className="reel-content">
              <h4>{featured?.title || "No highlight available yet"}</h4>
              <p>{featured?.author || "Sol7 Community"}</p>
            </div>
          </div>

          <div className="card glass small-card">
            <div className="small-icon">?</div>
            <h3>Daily Quiz</h3>
            <p>
              {hasPositiveNumber(stats.posts)
                ? `${stats.posts} fresh community questions can help you practice today.`
                : "Fresh community questions will appear here when feed data is available."}
            </p>
            <div className="small-footer">
              <span>{hasPositiveNumber(stats.answers) ? `${stats.answers} answers` : "Answers syncing"}</span>
              <span>{hasPositiveNumber(stats.posts) ? `${stats.posts} doubts` : "Doubts syncing"}</span>
            </div>
          </div>

          <div className="card glass small-card">
            <div className="small-icon">?</div>
            <h3>Doubt Portal</h3>
            <p>
              {hasPositiveNumber(stats.teachers)
                ? `Connect with ${stats.teachers} available teachers and solve your next doubt.`
                : "Available teachers will appear here when teacher data is available."}
            </p>
            <div className="small-footer">
              <span>{hasPositiveNumber(stats.teachers) ? `${stats.teachers} teachers` : "Teachers syncing"}</span>
              <span>Live help</span>
            </div>
          </div>

          <div className="card glass progress-card">
            <div>
              <h3>Season Progress</h3>
              <p>
                {hasPositiveNumber(stats.nextLevelXp) ? (
                  <>
                    You are {stats.nextLevelXp} XP away from
                    <span> Level {(stats.level || 1) + 1}</span>
                  </>
                ) : (
                  "Progress data will appear after your first activity."
                )}
              </p>
            </div>

            <div className="season-progress">
              <div className="season-fill" style={{ width: `${stats.progress || 0}%` }}></div>
            </div>

            <button className="claim-btn" type="button">
              Claim Rewards
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
