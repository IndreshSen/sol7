"use client";

import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { clearAuthCookies, broadcastAuthChange } from "@/lib/authBroadcast";
import styles from "./DashboardSidebar.module.css";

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

const LayoutDashboard = ({ size }) => (
  <Icon size={size}>
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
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

const SignOutIcon = ({ size }) => (
  <Icon size={size}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </Icon>
);

const getActiveFromPathname = (pathname) => {
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) return "dashboard";
  if (pathname === "/solwar" || pathname.startsWith("/solwar/")) return "solwar";
  if (pathname === "/battleground" || pathname.startsWith("/battleground/")) return "battleground";
  if (pathname === "/quiz" || pathname.startsWith("/quiz/")) return "quiz";
  if (pathname === "/doubt" || pathname.startsWith("/doubt/")) return "doubt";
  if (pathname === "/testseries" || pathname.startsWith("/testseries/")) return "testseries";
  if (pathname === "/reel" || pathname.startsWith("/reel/")) return "reel";
  return "";
};

export default function DashboardSidebar({ active }) {
  const router = useRouter();
  const pathname = usePathname();
  const currentActive = active ?? getActiveFromPathname(pathname);

  const handleLogout = async () => {
    try {
      if (auth) {
        await signOut(auth).catch(() => { });
      }
      const keysToRemove = ["user", "userId", "user_id", "id", "uid", "token"];
      keysToRemove.forEach((key) => localStorage.removeItem(key));
      clearAuthCookies();
      broadcastAuthChange();
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };
  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside className={styles.sidebar}>
        <div>

          <div className={styles.sidebarMenu}>
            <button
              className={`${styles.menuItem} ${currentActive === "dashboard" ? styles.active : ""}`}
              type="button"
              onClick={() => router.push("/dashboard")}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>

            <button
              className={`${styles.menuItem} ${currentActive === "solwar" ? styles.active : ""}`}
              type="button"
              onClick={() => router.push("/solwar")}
            >
              <Swords size={18} />
              <span>Sol War</span>
            </button>

            {/* <button
              className={`${styles.menuItem} ${currentActive === "battleground" ? styles.active : ""}`}
              type="button"
              onClick={() => router.push("/battleground")}
            >
              <Gamepad2 size={18} />
              <span>Battleground</span>
            </button> */}
            {/* 
            <button
              className={`${styles.menuItem} ${currentActive === "quiz" ? styles.active : ""}`}
              type="button"
              onClick={() => router.push("/quiz")}
            >
              <ClipboardList size={18} />
              <span>Quiz</span>
            </button> */}

            <button
              className={`${styles.menuItem} ${currentActive === "doubt" ? styles.active : ""}`}
              type="button"
              onClick={() => router.push("/doubt")}
            >
              <HelpCircle size={18} />
              <span>Doubt</span>
            </button>

            <button
              className={`${styles.menuItem} ${currentActive === "testseries" ? styles.active : ""}`}
              type="button"
              onClick={() => router.push("/testseries")}
            >
              <FileText size={18} />
              <span>Test Series</span>
            </button>

            <button
              className={`${styles.menuItem} ${currentActive === "reel" ? styles.active : ""}`}
              type="button"
              onClick={() => router.push("/reel")}
            >
              <Clapperboard size={18} />
              <span>Reels</span>
            </button>
          </div>
        </div>

        <div className={styles.sidebarFooter}>
          <button className={styles.upgradeBtn} type="button">
            <span>Upgrade to Elite</span>
          </button>

          <button
            className={styles.sidebarFooterBtn}
            onClick={() => router.push("/help-center")}
            type="button"
          >
            <HelpCircle size={18} />
            <span>Help Center</span>
          </button>

          <button
            className={styles.sidebarFooterBtn}
            onClick={handleLogout}
            type="button"
          >
            <SignOutIcon size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className={styles.mobileBottomNav}>
        <button
          className={`${styles.mobileBottomNavItem} ${currentActive === "dashboard" ? styles.active : ""}`}
          onClick={() => router.push("/dashboard")}
          type="button"
        >
          <LayoutDashboard size={18} />
          <span>Home</span>
        </button>

        <button
          className={`${styles.mobileBottomNavItem} ${currentActive === "solwar" ? styles.active : ""}`}
          onClick={() => router.push("/solwar")}
          type="button"
        >
          <Swords size={18} />
          <span>Sol War</span>
        </button>

        {/* <button
          className={`${styles.mobileBottomNavItem} ${currentActive === "quiz" ? styles.active : ""}`}
          onClick={() => router.push("/quiz")}
          type="button"
        >
          <ClipboardList size={18} />
          <span>Quiz</span>
        </button> */}

        {/* <button
          className={`${styles.mobileBottomNavItem} ${currentActive === "battleground" ? styles.active : ""}`}
          onClick={() => router.push("/battleground")}
          type="button"
        >
          <Gamepad2 size={18} />
          <span>Battle</span>
        </button> */}

        <button
          className={`${styles.mobileBottomNavItem} ${currentActive === "testseries" ? styles.active : ""}`}
          onClick={() => router.push("/testseries")}
          type="button"
        >
          <FileText size={18} />
          <span>Tests</span>
        </button>

        <button
          className={`${styles.mobileBottomNavItem} ${currentActive === "reel" ? styles.active : ""}`}
          onClick={() => router.push("/reel")}
          type="button"
        >
          <Clapperboard size={18} />
          <span>Reels</span>
        </button>
      </nav>
    </>
  );
}
