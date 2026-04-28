import styles from '../support.module.css';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Read the SOL7 Privacy Policy and learn how we collect, use, and safeguard your data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>Legal</span>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.subtitle}>
            Last Updated: April 25, 2026
          </p>
        </div>
      </section>

      <main className={styles.content}>
        <section className={styles.section}>
          <h2>1. Introduction</h2>
          <p>
            Welcome to SOL7. We are committed to protecting your personal information and your right to privacy. This
            Privacy Policy explains how we collect, use, and safeguard your data when you use our platform to connect
            with teachers for doubt solving.
          </p>
        </section>

        <section className={styles.section}>
          <h2>2. Information We Collect</h2>
          <p>We collect information that you provide directly to us when you register and use our services:</p>
          <ul>
            <li>Personal Details: Name, email address, and phone number.</li>
            <li>Usage Data: Information about how you interact with our platform.</li>
            <li>Academic Content: Doubts, questions, and images you upload for solving.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>3. How We Use Your Data</h2>
          <p>We use the collected information for the following purposes:</p>
          <ul>
            <li>To provide and maintain our service.</li>
            <li>To connect students with the right teachers.</li>
            <li>To improve our platform and user experience.</li>
            <li>To communicate with you regarding updates or support.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>4. Data Sharing</h2>
          <p>We do not sell your personal data. We only share information with trusted third parties necessary for:</p>
          <ul>
            <li>Payment processing, including services such as Razorpay and Stripe.</li>
            <li>Analytics to understand platform usage.</li>
            <li>Legal compliance when required by law.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>5. Data Security</h2>
          <p>
            We implement appropriate technical and organizational security measures to protect your data from
            unauthorized access, alteration, or disclosure. However, no method of transmission over the internet is 100%
            secure.
          </p>
        </section>

        <section className={styles.section}>
          <h2>6. Cookies</h2>
          <p>
            We use cookies to enhance your browsing experience, remember your preferences, and analyze our traffic. You
            can manage cookie settings through your browser.
          </p>
        </section>

        <section className={styles.section}>
          <h2>7. User Rights</h2>
          <p>You have the following rights regarding your data:</p>
          <ul>
            <li>Access: Request a copy of your personal data.</li>
            <li>Correction: Update or correct your information.</li>
            <li>Deletion: Request to delete your account and associated data.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>How to delete your account</h2>
          <p>
            To delete your account, please email us at{' '}
            <a className={styles.mailLink} href="mailto:sol7youofficial@gmail.com">
              sol7youofficial@gmail.com
            </a>
            .
          </p>
        </section>

        <section className={styles.section}>
          <h2>8. Changes to Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new
            policy on this page and updating the &quot;Last Updated&quot; date.
          </p>
        </section>

        <section className={styles.section}>
          <h2>9. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at:{' '}
            <a className={styles.mailLink} href="mailto:sol7youofficial@gmail.com">
              sol7youofficial@gmail.com
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
