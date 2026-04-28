import styles from '../support.module.css';

export const metadata = {
  title: 'Delete Account',
  description: 'Learn how to request deletion of your SOL7 account.',
};

export default function DeleteAccountPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>Account</span>
          <h1 className={styles.title}>How to delete your account</h1>
          <p className={styles.subtitle}>
            To delete your SOL7 account, please send us an email request from your registered email address.
          </p>
        </div>
      </section>

      <main className={styles.content}>
        <section className={styles.section}>
          <h2>Delete account request</h2>
          <p>
            To delete your account, please email us at{' '}
            <a className={styles.mailLink} href="mailto:sol7youofficial@gmail.com">
              sol7youofficial@gmail.com
            </a>
            .
          </p>
        </section>

        <section className={styles.section}>
          <h2>What to include</h2>
          <ul>
            <li>Your registered name.</li>
            <li>Your registered email address or phone number.</li>
            <li>A short message saying you want to delete your SOL7 account.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
