"use client";

import DashboardSidebar from "@/components/DashboardSidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";

import styles from "./Layout.module.css";

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.dashboardLayout}>
      <div className={styles.sidebar}>
        <DashboardSidebar />
      </div>

      <div className={styles.mainWrapper}>
        <div className={styles.headerWrapper}>
          <Header />
        </div>

        <main className={styles.mainContent}>
          <div className={styles.contentContainer}>
            {children}
          </div>

          <div className={styles.footerWrapper}>
            <Footer />
          </div>
        </main>
      </div>

      <MobileBottomNav />
    </div>
  );
}