'use client';
import styles from './JobCard.module.css';

export default function JobCard({ job, onSave, onApply, onClick }) {
  const getScoreColor = (score) => {
    if (score >= 90) return 'var(--color-success)';
    if (score >= 75) return 'var(--color-primary-500)';
    if (score >= 60) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

  const getScoreLabel = (score) => {
    if (score >= 90) return 'Excellent Match';
    if (score >= 75) return 'Strong Match';
    if (score >= 60) return 'Good Match';
    return 'Partial Match';
  };

  return (
    <div className={styles.card} onClick={onClick} role="article" aria-label={`${job.title} at ${job.company}`}>
      <div className={styles.header}>
        <div className={styles.companyInfo}>
          <span className={styles.companyLogo}>{job.companyLogo}</span>
          <div>
            <h3 className={styles.title}>{job.title}</h3>
            <p className={styles.company}>{job.company}</p>
          </div>
        </div>
        <div className={styles.matchBadge} style={{ '--score-color': getScoreColor(job.matchScore) }}>
          <span className={styles.matchPercent}>{job.matchScore}%</span>
          <span className={styles.matchLabel}>{getScoreLabel(job.matchScore)}</span>
        </div>
      </div>

      <div className={styles.meta}>
        <span className={styles.metaItem}>📍 {job.location}</span>
        <span className={styles.metaItem}>💰 {job.salary}</span>
        <span className={styles.metaItem}>🏢 {job.type}</span>
        <span className={`${styles.metaItem} ${styles.remoteBadge}`}>
          {job.remote === 'Remote' ? '🌍' : job.remote === 'Hybrid' ? '🔄' : '🏠'} {job.remote}
        </span>
      </div>

      <p className={styles.description}>{job.description}</p>

      <div className={styles.skills}>
        {job.matchedSkills?.map(skill => (
          <span key={skill} className={`${styles.skillTag} ${styles.matched}`}>{skill} ✓</span>
        ))}
        {job.missingSkills?.map(skill => (
          <span key={skill} className={`${styles.skillTag} ${styles.missing}`}>{skill}</span>
        ))}
      </div>

      <div className={styles.footer}>
        <span className={styles.posted}>{job.postedDate}</span>
        <div className={styles.actions}>
          <button className={`btn btn-secondary btn-sm`} onClick={(e) => { e.stopPropagation(); onSave?.(job.id); }}>
            ♡ Save
          </button>
          <button className={`btn btn-primary btn-sm`} onClick={(e) => { e.stopPropagation(); onApply?.(job.id); }}>
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}
