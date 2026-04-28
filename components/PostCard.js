import Link from 'next/link';
import styles from './PostCard.module.css';

export default function PostCard({ post }) {
  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <Link href={`/community/${post.id}`} className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar}>
          {post.user_image ? (
            <img src={post.user_image} alt={post.user_name} className={styles.avatarImg} />
          ) : (
            <span className={styles.avatarFallback}>
              {post.user_name?.charAt(0)?.toUpperCase() || '?'}
            </span>
          )}
        </div>
        <div className={styles.meta}>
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

      <p className={styles.text}>{post.text}</p>

      {post.image_url && (
        <div className={styles.imageWrap}>
          <img src={post.image_url} alt="Question" className={styles.image} />
        </div>
      )}

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statIcon}>▲</span>
          <span>{post.votes_count || 0}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statIcon}>💬</span>
          <span>{post.answers_count || 0} answers</span>
        </div>
      </div>
    </Link>
  );
}
