import { fetchTeachers } from '@/lib/api';
import TeacherCard from '@/components/TeacherCard';
import SkeletonLoader from '@/components/s/SkeletonLoader/SkeletonLoader';
import styles from './page.module.css';

export const metadata = {
  title: 'Expert Teachers — Find Your Perfect Tutor',
  description: 'Browse expert teachers for JEE, NEET, and Board exams. IIT, NIT, AIIMS alumni. Verified reviews and ratings. Physics, Chemistry, Maths, Biology tutors.',
  openGraph: {
    title: 'Sol7 Teachers — Expert Tutors for JEE, NEET & Boards',
    description: 'Find and connect with expert teachers on Sol7.',
  },
};

export default async function TeachersPage() {
  const teachers = await fetchTeachers();

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <h1 className={styles.title}>Expert Teachers</h1>
          <p className={styles.subtitle}>
            IIT, NIT, AIIMS alumni — verified, experienced, aur ready to help
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.grid}>
          {teachers && teachers.length > 0 ? (
            teachers.map((teacher) => (
              <TeacherCard key={teacher.id} teacher={teacher} />
            ))
          ) : (
            <div className={styles.empty}>
              <SkeletonLoader count={6} variant="card" aria-label="Loading teachers" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
