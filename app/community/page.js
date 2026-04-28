import { fetchFeed } from '@/lib/api';
import PostCard from '@/components/PostCard';
import styles from './page.module.css';

export const metadata = {
  title: 'Community Doubts — Ask & Solve Questions',
  description: 'Browse thousands of student doubts in Physics, Chemistry, Maths, Biology. Get answers from experts and fellow students. JEE, NEET, Board exam questions.',
  openGraph: {
    title: 'Sol7 Community — Student Doubts & Answers',
    description: 'Browse and answer doubts from students across India.',
  },
};

export default async function CommunityPage() {
  const posts = await fetchFeed('latest');

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <h1 className={styles.title}>Community Doubts</h1>
          <p className={styles.subtitle}>
            Students ke real doubts — Physics, Chemistry, Maths, Biology aur bahut kuch
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.feedGrid}>
          {posts && posts.length > 0 ? (
            posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <div className={styles.empty}>
              <p>Abhi koi doubt nahi hai. App download karke pehla doubt post karo! 🚀</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
