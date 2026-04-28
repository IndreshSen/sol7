import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: {
    default: 'Sol7 — Doubt Solve Karo, Instantly!',
    template: '%s | Sol7',
  },
  description: 'Sol7 is India\'s #1 EdTech platform for instant doubt solving. Connect with expert teachers, join the student community, and ace your exams.',
  keywords: ['doubt solving', 'edtech', 'JEE preparation', 'NEET preparation', 'online tutoring', 'Sol7', 'Indian students'],
  openGraph: {
    title: 'Sol7 — Doubt Solve Karo, Instantly!',
    description: 'India\'s #1 EdTech platform for instant doubt solving.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Sol7',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sol7 — Doubt Solve Karo, Instantly!',
    description: 'India\'s #1 EdTech platform for instant doubt solving.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
