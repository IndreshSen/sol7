"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DashboardLayout from "@/components/Layout/MainLayout";

export default function AppShell({ children }) {
  const pathname = usePathname();

  const dashboardRoutes = [
    "/dashboard",
    "/solwar",
    "/profile",
    "/settings",
    "/battleground",
    "/quiz",
    "/doubt",
    "/testseries",
    "/reel",
    "/sat",
    "/sat-question"
  ];

  const isDashboardRoute = dashboardRoutes.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(route + "/")
  );

  if (isDashboardRoute) {
    return (
      <DashboardLayout>
        {children}
      </DashboardLayout>
    );
  }

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}