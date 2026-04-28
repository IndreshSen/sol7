import styles from '../support.module.css';

export const metadata = {
  title: 'Terms & Conditions',
  description: 'Read the SOL7 Terms and Conditions for students, teachers, payments, accounts, and platform use.',
};

export default function TermsAndConditionsPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>Legal</span>
          <h1 className={styles.title}>Terms &amp; Conditions</h1>
          <p className={styles.subtitle}>
            Last Updated: April 25, 2026
          </p>
        </div>
      </section>

      <main className={styles.content}>
        <section className={styles.section}>
          <h2>1. Introduction</h2>
          <p>
            By accessing or using SOL7, you agree to be bound by these Terms and Conditions. If you disagree with any
            part of these terms, you may not access our services. Our platform connects students with teachers for
            educational doubt solving.
          </p>
        </section>

        <section className={styles.section}>
          <h2>2. Eligibility</h2>
          <p>
            Students: Must be currently enrolled in an educational institution or seeking learning support. Minors
            should use the platform under parental supervision.
          </p>
          <p>
            Teachers: Must provide accurate credentials and undergo a verification process to offer solving services on
            the platform.
          </p>
        </section>

        <section className={styles.section}>
          <h2>3. User Responsibilities</h2>
          <p>Users agree NOT to:</p>
          <ul>
            <li>Misuse the platform for non-educational purposes.</li>
            <li>Post abusive, hateful, or inappropriate content.</li>
            <li>Attempt to bypass our security or payment systems.</li>
            <li>Share personal contact details to move sessions off-platform.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>4. Teacher Guidelines</h2>
          <p>
            Teachers must provide clear, step-by-step explanations for doubts. Academic integrity is paramount; teachers
            should guide students towards understanding rather than just providing final answers without explanation.
          </p>
        </section>

        <section className={styles.section}>
          <h2>5. Payments &amp; Refunds</h2>
          <p>
            Payments for doubt solving are handled through our secure payment gateway. Refunds are considered only in
            cases where the service was not delivered as promised or technical errors occurred, subject to our internal
            review.
          </p>
        </section>

        <section className={styles.section}>
          <h2>6. Account Rules</h2>
          <p>
            We reserve the right to suspend or ban accounts that violate these terms, engage in fraudulent activity, or
            exhibit behavior harmful to our community.
          </p>
        </section>

        <section className={styles.section}>
          <h2>7. Intellectual Property</h2>
          <p>
            All content, logos, and software on SOL7 are the property of SOL7 or its licensors. Users retain rights to
            their specific queries but grant SOL7 a license to use anonymized doubts for educational database
            improvement.
          </p>
        </section>

        <section className={styles.section}>
          <h2>8. Limitation of Liability</h2>
          <p>
            SOL7 is not liable for any indirect, incidental, or consequential damages arising from your use of the
            platform or the educational advice provided by teachers.
          </p>
        </section>

        <section className={styles.section}>
          <h2>9. Termination</h2>
          <p>
            We may terminate or suspend access to our service immediately, without prior notice, for conduct that we
            believe violates these Terms or is harmful to other users.
          </p>
        </section>

        <section className={styles.section}>
          <h2>10. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Your continued use of the platform after changes are
            posted constitutes acceptance of the new terms.
          </p>
        </section>

        <section className={styles.section}>
          <h2>11. Contact Details</h2>
          <p>
            For any queries regarding these terms, please contact:{' '}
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
