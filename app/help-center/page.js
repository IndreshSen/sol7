import styles from '../support.module.css';

export const metadata = {
  title: 'Help Center',
  description: 'Get help with Sol7 accounts, doubt solving, teachers, payments, and app support.',
};

export default function HelpCenterPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>Support</span>
          <h1 className={styles.title}>Help Center</h1>
          <p className={styles.subtitle}>
            Need help using Sol7? Find quick answers for common account, teacher, community, and download questions.
          </p>
        </div>
      </section>

      <main className={styles.content}>
        <section className={styles.section}>
          <h2>Getting Started</h2>
          <ul>
            <li>Download the Sol7 app and create your student account.</li>
            <li>Post your doubt with text or an image for faster help.</li>
            <li>Choose a subject and connect with available teachers.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Account & App Help</h2>
          <p>
            If you cannot sign in, update your app, check your internet connection, and try again. For account-specific
            help, contact us from your registered email.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Contact Support</h2>
          <p>
            Email us at{' '}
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
