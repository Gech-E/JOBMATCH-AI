import styles from './Skeleton.module.css';

export function SkeletonCard() {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={`${styles.bone} ${styles.avatar}`} />
        <div className={styles.headerText}>
          <div className={`${styles.bone} ${styles.title}`} />
          <div className={`${styles.bone} ${styles.subtitle}`} />
        </div>
      </div>
      <div className={`${styles.bone} ${styles.line}`} />
      <div className={`${styles.bone} ${styles.lineShort}`} />
      <div className={styles.tags}>
        <div className={`${styles.bone} ${styles.tag}`} />
        <div className={`${styles.bone} ${styles.tag}`} />
        <div className={`${styles.bone} ${styles.tag}`} />
      </div>
    </div>
  );
}

export function SkeletonText({ lines = 3, width }) {
  return (
    <div className={styles.textGroup}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`${styles.bone} ${styles.line}`}
          style={{ width: width || (i === lines - 1 ? '60%' : '100%') }}
        />
      ))}
    </div>
  );
}

export function SkeletonCircle({ size = 48 }) {
  return <div className={`${styles.bone} ${styles.circle}`} style={{ width: size, height: size }} />;
}
