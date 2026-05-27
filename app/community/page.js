"use client";

import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { computeHeaderProfile, readStoredUserJson } from "@/lib/authBroadcast";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import styles from "./page.module.css";

const STORAGE_KEY = "sol7-community-posts";

const initialPosts = [
  {
    id: "seed-1",
    author: "Pilot Nova",
    avatar: "https://i.pravatar.cc/100?img=12",
    level: "Lvl 24",
    time: "2h ago",
    text:
      "Can anyone breakdown the quickest way to solve multi-variable integration using the Sector 7 methodology? I'm hitting a wall with the coordinate transformations in my latest sim.",
    tags: ["#Calculus-III", "#Sector7", "#Engineering"],
    likes: "1.2k",
    comments: "48",
    shares: "12",
  },
  {
    id: "seed-2",
    author: "Commander Vega",
    avatar: "https://i.pravatar.cc/100?img=32",
    level: "Lvl 89",
    time: "5h ago",
    text:
      "Strategy Tip: Use the Pomodoro Protocol during your deep-dive study sessions. 25 mins of total focus followed by 5 mins of stretches.",
    tags: ["#Biology", "#StudyFlow"],
    likes: "3.4k",
    comments: "156",
    shares: "89",
  },
];

function getStoredPosts() {
  if (typeof window === "undefined") return initialPosts;

  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored) && stored.length ? stored : initialPosts;
  } catch {
    return initialPosts;
  }
}

function getUserLevel() {
  const stored = readStoredUserJson();
  const level = stored.level || stored.userLevel || stored.rank || "";
  return level ? `Lvl ${level}` : "Lvl 1";
}

export default function CommunityPage() {
  const [profile, setProfile] = useState({
    displayName: "Profile",
    avatarSrc:
      "https://ui-avatars.com/api/?name=Profile&background=3A86FF&color=fff&size=64",
  });
  const [posts, setPosts] = useState(initialPosts);
  const [postText, setPostText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadingTimer = window.setTimeout(() => {
      setPosts(getStoredPosts());
      setLoading(false);
    }, 650);

    const syncProfile = (firebaseUser = auth?.currentUser ?? null) => {
      setProfile(computeHeaderProfile(firebaseUser));
    };

    syncProfile();
    const unsubAuth =
      auth &&
      onAuthStateChanged(auth, (user) => {
        syncProfile(user);
      });

    const syncStoredProfile = () => syncProfile(auth?.currentUser ?? null);
    window.addEventListener("storage", syncStoredProfile);
    window.addEventListener("sol7-auth-change", syncStoredProfile);

    return () => {
      window.clearTimeout(loadingTimer);
      unsubAuth?.();
      window.removeEventListener("storage", syncStoredProfile);
      window.removeEventListener("sol7-auth-change", syncStoredProfile);
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    }
  }, [posts]);

  const currentUserLevel = useMemo(() => getUserLevel(), [profile.displayName]);
  const canPost = postText.trim().length > 0;

  const handlePost = () => {
    const text = postText.trim();
    if (!text) return;

    const nextPost = {
      id: `local-${Date.now()}`,
      author: profile.displayName,
      avatar: profile.avatarSrc,
      level: currentUserLevel,
      time: "Just now",
      text,
      tags: ["#Community", "#Doubt"],
      likes: "0",
      comments: "0",
      shares: "0",
    };

    setPosts((current) => [nextPost, ...current]);
    setPostText("");
  };

  return (
    <div className={styles.communityPage}>
      <div className={styles.mainLayout}>
        <div className={styles.feedSection}>
          <div className={styles.createPost}>
            <div className={styles.createTop}>
              <img src={profile.avatarSrc} alt="" className={styles.avatar} />

              <textarea
                value={postText}
                onChange={(event) => setPostText(event.target.value)}
                placeholder={`Post a Tactical Question as ${profile.displayName}...`}
              />
            </div>

            <div className={styles.createBottom}>
              <div className={styles.postIcons}>
                <span>IMG</span>
                <span>POLL</span>
                <span>{"</>"}</span>
              </div>

              <button type="button" onClick={handlePost} disabled={!canPost}>
                Post
              </button>
            </div>
          </div>

          {loading ? (
            <SkeletonLoader count={3} variant="feed" aria-label="Loading community posts" />
          ) : (
            posts.map((post) => (
              <div className={styles.postCard} key={post.id}>
                <div className={styles.postHeader}>
                  <div className={styles.userInfo}>
                    <img src={post.avatar} alt="" className={styles.avatar} />

                    <div>
                      <div className={styles.nameRow}>
                        <h3>{post.author}</h3>
                        <span className={styles.level}>{post.level}</span>
                        <small>- {post.time}</small>
                      </div>
                    </div>
                  </div>

                  <span className={styles.more}>...</span>
                </div>

                <p className={styles.postText}>{post.text}</p>

                <div className={styles.tags}>
                  {post.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className={styles.postActions}>
                  <span>Like {post.likes}</span>
                  <span>Comments {post.comments}</span>
                  <span>Share {post.shares}</span>
                  <span>Save</span>
                </div>
              </div>
            ))
          )}
        </div>

        <aside className={styles.sidebar}>
          <div className={styles.sidebarCard}>
            <h3>Trending Sectors</h3>

            <div className={styles.trendItem}>
              <p>PHYSICS | TRENDING</p>
              <h4>#QuantumFieldTheory</h4>
              <span>2.4k Tactical Posts</span>
            </div>

            <div className={styles.trendItem}>
              <p>HISTORY | TRENDING</p>
              <h4>#MarsColonization101</h4>
              <span>1.8k Tactical Posts</span>
            </div>

            <div className={styles.trendItem}>
              <p>DEFENSE | EMERGING</p>
              <h4>#CyberShieldMethods</h4>
              <span>942 Tactical Posts</span>
            </div>
          </div>

          <div className={styles.sidebarCard}>
            <h3>Top Pilots</h3>

            <div className={styles.pilot}>
              <div className={styles.pilotInfo}>
                <img src={profile.avatarSrc} alt="" />
                <div>
                  <h4>{profile.displayName}</h4>
                  <span>{currentUserLevel} | Your Profile</span>
                </div>
              </div>

              <button className={`${styles.followBtn} ${styles.following}`} type="button">
                You
              </button>
            </div>

            <div className={styles.pilot}>
              <div className={styles.pilotInfo}>
                <img src="https://i.pravatar.cc/100?img=44" alt="" />
                <div>
                  <h4>Z-One Alpha</h4>
                  <span>Lvl 94 | Sector 1</span>
                </div>
              </div>

              <button className={styles.followBtn} type="button">
                Follow
              </button>
            </div>

            <div className={styles.pilot}>
              <div className={styles.pilotInfo}>
                <img src="https://i.pravatar.cc/100?img=52" alt="" />
                <div>
                  <h4>DataGhost</h4>
                  <span>Lvl 52 | Sector 4</span>
                </div>
              </div>

              <button className={styles.followBtn} type="button">
                Follow
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
