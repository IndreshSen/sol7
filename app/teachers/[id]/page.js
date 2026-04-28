import { fetchTeacher, fetchTeacherReviews } from '@/lib/api';
import { notFound } from 'next/navigation';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const teacher = await fetchTeacher(id);
  if (!teacher) return { title: 'Teacher Not Found' };
  return {
    title: `${teacher.name} — ${teacher.subject || 'Expert Teacher'}`,
    description: `${teacher.name} is an expert teacher on Sol7. ${teacher.experience || ''}. Rating: ${teacher.rating}/5. ${teacher.bio || ''}`.substring(0, 160),
    openGraph: {
      title: `${teacher.name} — Sol7 Teacher Profile`,
      description: teacher.bio?.substring(0, 160) || `Expert ${teacher.subject} teacher on Sol7`,
      images: teacher.image ? [{ url: teacher.image }] : [],
    },
  };
}

export default async function TeacherProfilePage({ params }) {
  const { id } = await params;
  const [teacher, reviews] = await Promise.all([
    fetchTeacher(id),
    fetchTeacherReviews(id),
  ]);

  if (!teacher) notFound();

  const renderStars = (rating) => {
    const stars = [];
    const r = parseFloat(rating) || 0;
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= Math.round(r) ? '★' : '☆');
    }
    return stars.join('');
  };

  // JSON-LD Person Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: teacher.name,
    jobTitle: 'Teacher',
    description: teacher.bio || '',
    image: teacher.image || '',
    alumniOf: teacher.education || '',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: teacher.rating || 0,
      reviewCount: teacher.reviews_count || 0,
      bestRating: 5,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className={styles.page}>
        {/* Profile Header */}
        <div className={styles.profileHeader}>
          <div className={styles.profileInner}>
            <div className={styles.profileLeft}>
              <div className={styles.profileImageWrap}>
                <img
                  src={teacher.image || `https://ui-avatars.com/api/?name=${teacher.name}&background=3A86FF&color=fff&size=200`}
                  alt={teacher.name}
                  className={styles.profileImage}
                />
                {teacher.isOnline && <span className={styles.onlineDot} />}
              </div>
              <div className={styles.profileInfo}>
                <h1 className={styles.profileName}>{teacher.name}</h1>
                <p className={styles.profileSubject}>{teacher.subject || 'General'}</p>
                <div className={styles.profileRating}>
                  <span className={styles.stars}>{renderStars(teacher.rating)}</span>
                  <span className={styles.ratingNum}>{teacher.rating || '0.0'}</span>
                  <span className={styles.reviewCount}>({teacher.reviews_count || 0} reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.mainCol}>
            {/* Bio */}
            {teacher.bio && (
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>About</h2>
                <p className={styles.bio}>{teacher.bio}</p>
              </section>
            )}

            {/* Stats */}
            <section className={styles.statsGrid}>
              <div className={styles.statCard}>
                <span className={styles.statNum}>{teacher.experience || 'N/A'}</span>
                <span className={styles.statLabel}>Experience</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNum}>{teacher.totalStudentsHelped || 0}+</span>
                <span className={styles.statLabel}>Students Helped</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNum}>{teacher.followers_count || 0}</span>
                <span className={styles.statLabel}>Followers</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNum}>{teacher.price || '0'}</span>
                <span className={styles.statLabel}>SolCoins/min</span>
              </div>
            </section>

            {/* Education */}
            {teacher.education && (
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>🎓 Education</h2>
                <p className={styles.educationText}>{teacher.education}</p>
              </section>
            )}

            {/* Reviews */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                ⭐ Reviews ({reviews.length})
              </h2>
              {reviews.length > 0 ? (
                <div className={styles.reviewsList}>
                  {reviews.map((review) => (
                    <div key={review.id} className={styles.reviewCard}>
                      <div className={styles.reviewHeader}>
                        <span className={styles.reviewName}>{review.studentName || review.user_name || 'Student'}</span>
                        <span className={styles.reviewStars}>{renderStars(review.rating)}</span>
                      </div>
                      <p className={styles.reviewComment}>{review.comment}</p>
                      <span className={styles.reviewDate}>{review.date}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.noReviews}>Abhi koi review nahi hai.</p>
              )}
            </section>

            {/* Digital Products */}
            {teacher.digitalProducts && teacher.digitalProducts.length > 0 && (
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>📚 Digital Products</h2>
                <div className={styles.productsGrid}>
                  {teacher.digitalProducts.map((product) => (
                    <div key={product.id} className={styles.productCard}>
                      {product.image && (
                        <img src={product.image} alt={product.title} className={styles.productImage} />
                      )}
                      <div className={styles.productInfo}>
                        <h3 className={styles.productTitle}>{product.title}</h3>
                        <span className={styles.productType}>{product.type || 'PDF'}</span>
                        <span className={styles.productPrice}>₹{product.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaInner}>
            <p>{teacher.name} se baat karna chahte ho?</p>
            <a href="https://sol7.in/download" className={styles.ctaBtn}>
              📱 Sol7 App Download Karo
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
