"use client";

import { usePathname, useRouter } from "next/navigation";
import styles from "./MobileBottomNav.module.css";

const Icon = ({ children, size = 24 }) => (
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

const HomeIcon = ({ size }) => (
  <Icon size={size}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </Icon>
);

const SwordsIcon = ({ size }) => (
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

const MessageCircleQuestionIcon = ({ size }) => (
  <Icon size={size}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </Icon>
);

const ClipboardCheckIcon = ({ size }) => (
  <Icon size={size}>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="m9 14 2 2 4-4" />
  </Icon>
);

const PlaySquareIcon = ({ size }) => (
  <Icon size={size}>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <path d="m9 8 6 4-6 4Z" />
  </Icon>
);

const getActiveFromPathname = (pathname) => {
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) return "dashboard";
  if (pathname === "/solwar" || pathname.startsWith("/solwar/")) return "solwar";
  if (pathname === "/doubt" || pathname.startsWith("/doubt/")) return "doubt";
  if (pathname === "/testseries" || pathname.startsWith("/testseries/")) return "testseries";
  if (pathname === "/reel" || pathname.startsWith("/reel/")) return "reel";
  return "";
};

export default function MobileBottomNav() {
  const router = useRouter();
  const pathname = usePathname();
  const currentActive = getActiveFromPathname(pathname);

  const navItems = [
    { id: "dashboard", label: "Home", icon: HomeIcon, route: "/dashboard" },
    { id: "solwar", label: "Sol War", icon: SwordsIcon, route: "/solwar" },
    { id: "doubt", label: "Doubt", icon: MessageCircleQuestionIcon, route: "/doubt" },
    { id: "testseries", label: "Test Series", icon: ClipboardCheckIcon, route: "/testseries" },
    { id: "reel", label: "Reels", icon: PlaySquareIcon, route: "/reel" },
  ];

  return (
    <nav className={styles.mobileBottomNav}>
      {navItems.map(({ id, label, icon: IconComponent, route }) => (
        <button
          key={id}
          className={`${styles.navItem} ${currentActive === id ? styles.active : ""}`}
          onClick={() => router.push(route)}
          type="button"
        >
          <div className={styles.iconContainer}>
            <IconComponent size={22} />
          </div>
          <span className={styles.label}>{label}</span>
        </button>
      ))}
    </nav>
  );
}
