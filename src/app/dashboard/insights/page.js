'use client';
import { skillGapData, learningPaths, careerTrajectory } from '@/data/mockData';
import styles from './insights.module.css';

export default function InsightsPage() {
  const maxLevel = 100;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>✦ AI Insights & Recommendations</h1>
        <p className={styles.subtitle}>Personalized analysis of your skills, gaps, and career trajectory.</p>
      </div>

      <div className={styles.layout}>
        {/* Skill Gap Analysis */}
        <div className={`card ${styles.section}`}>
          <h2 className={styles.sectionTitle}>Skill Gap Analysis</h2>
          <p className={styles.sectionSub}>How your skills align with top market demands</p>
          <div className={styles.skillBars}>
            {skillGapData.map(skill => (
              <div key={skill.skill} className={styles.skillRow}>
                <div className={styles.skillLabel}>
                  <span className={styles.skillName}>{skill.skill}</span>
                  <span className={styles.skillCategory}>{skill.category}</span>
                </div>
                <div className={styles.barContainer}>
                  <div className={styles.bar}>
                    <div
                      className={styles.barFill}
                      style={{
                        width: `${skill.level}%`,
                        background: skill.level >= 75 ? 'var(--color-success)' :
                                   skill.level >= 50 ? 'var(--color-primary-500)' :
                                   skill.level >= 25 ? 'var(--color-warning)' : 'var(--color-error)'
                      }}
                    />
                  </div>
                  <span className={styles.barValue}>{skill.level}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Paths */}
        <div className={`card ${styles.section}`}>
          <h2 className={styles.sectionTitle}>Recommended Learning Paths</h2>
          <p className={styles.sectionSub}>Courses and certifications to level up your career</p>
          <div className={styles.learningGrid}>
            {learningPaths.map(path => (
              <div key={path.id} className={styles.learningCard}>
                <div className={styles.learningTop}>
                  <span className={styles.learningIcon}>{path.icon}</span>
                  <span className={`badge badge-accent`}>{path.relevance}% relevant</span>
                </div>
                <h3 className={styles.learningTitle}>{path.title}</h3>
                <p className={styles.learningProvider}>{path.provider} · {path.duration}</p>
                <p className={styles.learningDesc}>{path.description}</p>
                <div className={styles.learningImpact}>
                  <span className={styles.impactIcon}>📈</span>
                  <span className={styles.impactText}>{path.impact}</span>
                </div>
                <button className="btn btn-secondary btn-sm" style={{ width: '100%', marginTop: 'var(--space-3)' }}>
                  Start Learning →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Career Trajectory */}
        <div className={`card ${styles.section}`}>
          <h2 className={styles.sectionTitle}>Career Trajectory</h2>
          <p className={styles.sectionSub}>AI-predicted career growth based on your current trajectory</p>
          <div className={styles.trajectory}>
            {careerTrajectory.map((point, i) => (
              <div key={point.year} className={`${styles.trajPoint} ${point.projected ? styles.projected : ''}`}>
                <div className={styles.trajDot}>
                  <span className={styles.dot} style={{ background: point.projected ? 'var(--color-accent-500)' : 'var(--color-primary-500)' }} />
                  {i < careerTrajectory.length - 1 && <div className={styles.trajLine} />}
                </div>
                <div className={styles.trajContent}>
                  <span className={styles.trajYear}>{point.year}</span>
                  <span className={styles.trajRole}>{point.role}</span>
                  {point.projected && <span className={`badge badge-accent`}>Projected</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Insights */}
        <div className={styles.insightGrid}>
          <div className={`card ${styles.insightCard}`}>
            <span className={styles.insightEmoji}>💼</span>
            <h3 className={styles.insightTitle}>Hot Market</h3>
            <p className={styles.insightDesc}>Frontend engineers are in high demand. Your skills are valued at $180K+ average.</p>
          </div>
          <div className={`card ${styles.insightCard}`}>
            <span className={styles.insightEmoji}>📊</span>
            <h3 className={styles.insightTitle}>Trending Skills</h3>
            <p className={styles.insightDesc}>TypeScript, Rust, and AI/ML integration are the fastest-growing skill demands.</p>
          </div>
          <div className={`card ${styles.insightCard}`}>
            <span className={styles.insightEmoji}>🌍</span>
            <h3 className={styles.insightTitle}>Remote Trend</h3>
            <p className={styles.insightDesc}>63% of matching jobs offer remote or hybrid options in your field.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
