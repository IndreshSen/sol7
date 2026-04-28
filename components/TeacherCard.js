import Link from 'next/link';
import styles from './TeacherCard.module.css';

export default function TeacherCard({ teacher }) {
  const renderStars = (rating) => {
    const stars = [];
    const r = parseFloat(rating) || 0;
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= Math.round(r) ? '★' : '☆');
    }
    return stars.join('');
  };

  return (
    <Link href={`/teachers/${teacher.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={teacher.image || `https://ui-avatars.com/api/?name=${teacher.name}&background=3A86FF&color=fff&size=200`}
          alt={teacher.name}
          className={styles.image}
        />
        {teacher.isOnline && <span className={styles.onlineDot} />}
      </div>

      <div className={styles.content}>
        <h3 className={styles.name}>{teacher.name}</h3>
        <p className={styles.subject}>{teacher.subject || 'General'}</p>

        <div className={styles.ratingRow}>
          <span className={styles.stars}>{renderStars(teacher.rating)}</span>
          <span className={styles.ratingNum}>{teacher.rating || '0.0'}</span>
          <span className={styles.reviewCount}>({teacher.reviews_count || 0})</span>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}>📚 {teacher.experience || 'New'}</span>
          <span className={styles.metaItem}>👥 {teacher.totalStudentsHelped || 0} students</span>
        </div>

        <div className={styles.footer}>
          <span className={styles.price}>{teacher.price || '0'} SolCoins/min</span>
          <span className={styles.viewBtn}>View Profile →</span>
        </div>
      </div>
    </Link>
  );
}
