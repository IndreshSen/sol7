'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AppShell({ children }) {
  const pathname = usePathname();
  
  // Hide global Header/Footer for profile app areas.
  if (pathname === '/profile' || pathname.startsWith('/profile/')) {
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
