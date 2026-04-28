import { fetchPost, fetchAnswers } from '@/lib/api';
import { notFound } from 'next/navigation';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = await fetchPost(id);
  if (!post) return { title: 'Doubt Not Found' };
  const desc = post.text?.substring(0, 160) || '';
  return {
    title: `${post.subject || 'Doubt'}: ${post.text?.substring(0, 60)}...`,
    description: desc,
    openGraph: {
      title: `${post.subject || 'Doubt'} — Sol7 Community`,
      description: desc,
    },
  };
}

export default async function DoubtDetailPage({ params }) {
  const { id } = await params;
  const [post, answers] = await Promise.all([
    fetchPost(id),
    fetchAnswers(id),
  ]);

  if (!post) notFound();

  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days}d ago`;
    return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  // JSON-LD Structured Data (FAQ Schema)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'QAPage',
    mainEntity: {
      '@type': 'Question',
      name: post.text,
      text: post.text,
      dateCreated: post.created_at,
      author: { '@type': 'Person', name: post.user_name || 'Student' },
      answerCount: answers.length,
      ...(answers.length > 0 && {
        acceptedAnswer: {
          '@type': 'Answer',
          text: answers[0].text,
          dateCreated: answers[0].created_at,
          author: { '@type': 'Person', name: answers[0].user_name || 'Student' },
          upvoteCount: answers[0].votes_count || 0,
        },
        suggestedAnswer: answers.slice(1).map(a => ({
          '@type': 'Answer',
          text: a.text,
          dateCreated: a.created_at,
          author: { '@type': 'Person', name: a.user_name || 'Student' },
          upvoteCount: a.votes_count || 0,
        })),
      }),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className={styles.page}>
        <div className={styles.container}>
          {/* Question */}
          <article className={styles.questionCard}>
            <div className={styles.questionHeader}>
              <div className={styles.avatar}>
                {post.user_image ? (
                  <img src={post.user_image} alt={post.user_name} className={styles.avatarImg} />
                ) : (
                  <span className={styles.avatarFallback}>
                    {post.user_name?.charAt(0)?.toUpperCase() || '?'}
                  </span>
                )}
              </div>
              <div>
                <span className={styles.userName}>{post.user_name || 'Student'}</span>
                <span className={styles.time}>{timeAgo(post.created_at)}</span>
              </div>
            </div>

            {(post.class_name || post.subject) && (
              <div className={styles.tags}>
                {post.class_name && <span className={styles.tag}>{post.class_name}</span>}
                {post.subject && <span className={styles.tagSubject}>{post.subject}</span>}
              </div>
            )}

            <h1 className={styles.questionText}>{post.text}</h1>

            {post.image_url && (
              <div className={styles.imageWrap}>
                <img src={post.image_url} alt="Question" className={styles.image} />
              </div>
            )}

            <div className={styles.stats}>
              <span className={styles.stat}>▲ {post.votes_count || 0} votes</span>
              <span className={styles.stat}>💬 {post.answers_count || 0} answers</span>
            </div>
          </article>

          {/* Answers */}
          <section className={styles.answersSection}>
            <h2 className={styles.answersTitle}>
              {answers.length} {answers.length === 1 ? 'Answer' : 'Answers'}
            </h2>

            {answers.length > 0 ? (
              <div className={styles.answersList}>
                {answers.map((answer, idx) => (
                  <div key={answer.id} className={styles.answerCard}>
                    <div className={styles.answerHeader}>
                      <div className={styles.avatar}>
                        {answer.user_image ? (
                          <img src={answer.user_image} alt={answer.user_name} className={styles.avatarImg} />
                        ) : (
                          <span className={styles.avatarFallback}>
                            {answer.user_name?.charAt(0)?.toUpperCase() || '?'}
                          </span>
                        )}
                      </div>
                      <div>
                        <span className={styles.userName}>{answer.user_name || 'Student'}</span>
                        <span className={styles.time}>{timeAgo(answer.created_at)}</span>
                      </div>
                      {idx === 0 && <span className={styles.bestBadge}>⭐ Top Answer</span>}
                    </div>
                    <p className={styles.answerText}>{answer.text}</p>
                    <div className={styles.answerStats}>
                      <span>▲ {answer.votes_count || 0} votes</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.noAnswers}>
                <p>Abhi koi answer nahi aaya. App download karke pehla answer do!</p>
              </div>
            )}
          </section>

          {/* CTA */}
          <div className={styles.ctaBanner}>
            <p>Iss doubt ka answer jaante ho? Sol7 App download karo aur SolCoins kamao! 🪙</p>
            <a href="https://sol7.in/download" className={styles.ctaBtn}>Download App</a>
          </div>
        </div>
      </div>
    </>
  );
}
