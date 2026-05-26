'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AppShell({ children }) {
  const pathname = usePathname();
  
  // Hide global Header/Footer for profile app areas.
  const hideRoutes = ['/profile'];
  const shouldHide = hideRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + '/')
  );

  if (shouldHide) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
