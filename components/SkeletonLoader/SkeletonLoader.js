import styles from "./SkeletonLoader.module.css";

function FeedSkeleton({ index = 0 }) {
  return (
    <div className={styles.feedCard} style={{ "--delay": `${index * 90}ms` }}>
      <div className={styles.header}>
        <div className={styles.avatar}></div>
        <div className={styles.user}>
          <div className={styles.line}></div>
          <div className={styles.small}></div>
        </div>
      </div>

      <div className={styles.text}></div>
      <div className={styles.text}></div>
      <div className={styles.textShort}></div>
      <div className={styles.preview}></div>

      <div className={styles.actions}>
        <div className={styles.action}></div>
        <div className={styles.action}></div>
        <div className={styles.action}></div>
        <div className={styles.actionDot}></div>
      </div>
    </div>
  );
}

function CardSkeleton({ index = 0 }) {
  return (
    <div className={styles.card} style={{ "--delay": `${index * 90}ms` }}>
      <div className={styles.cardMedia}></div>
      <div className={styles.lineWide}></div>
      <div className={styles.small}></div>
      <div className={styles.pill}></div>
    </div>
  );
}

function ListSkeleton({ index = 0 }) {
  return (
    <div className={styles.listItem} style={{ "--delay": `${index * 90}ms` }}>
      <div className={styles.avatarSmall}></div>
      <div className={styles.user}>
        <div className={styles.line}></div>
        <div className={styles.small}></div>
      </div>
    </div>
  );
}

export default function SkeletonLoader({
  count = 3,
  variant = "feed",
  className = "",
  "aria-label": ariaLabel = "Loading content",
}) {
  const items = Array.from({ length: count }, (_, index) => index);
  const Skeleton = variant === "card" ? CardSkeleton : variant === "list" ? ListSkeleton : FeedSkeleton;

  return (
    <div className={`${styles.wrapper} ${styles[variant]} ${className}`} aria-label={ariaLabel}>
      {items.map((item) => (
        <Skeleton index={item} key={item} />
      ))}
    </div>
  );
}
