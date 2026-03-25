'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import JobCard from '@/components/JobCard';
import MatchGauge from '@/components/MatchGauge';
import { SkeletonCard } from '@/components/Skeleton';
import { currentUser, jobs } from '@/data/mockData';
import styles from './dashboardPage.module.css';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const quickActions = [
    { icon: '📄', title: 'Update CV', desc: 'Upload a new resume', href: '/dashboard/profile', color: '#6366F1' },
    { icon: '⚡', title: 'Improve Profile', desc: 'AI suggestions', href: '/dashboard/profile', color: '#8B5CF6' },
    { icon: '📝', title: 'Skill Assessment', desc: 'Test your skills', href: '/dashboard/insights', color: '#A78BFA' },
    { icon: '🎯', title: 'Job Preferences', desc: 'Refine matches', href: '/dashboard/jobs', color: '#4F46E5' },
  ];

  const completionItems = [
    { label: 'Basic Info', done: true },
    { label: 'Work Experience', done: true },
    { label: 'Skills', done: true },
    { label: 'Education', done: true },
    { label: 'Resume Upload', done: false },
    { label: 'Portfolio Link', done: false },
    { label: 'Preferences', done: false },
  ];

  return (
    <div className={styles.page}>
      {/* Greeting */}
      <div className={styles.greeting}>
        <div>
          <h1 className={styles.greetTitle}>Welcome back, {currentUser.name.split(' ')[0]}! 👋</h1>
          <p className={styles.greetSub}>Here&apos;s your job matching summary for today.</p>
        </div>
        <div className={styles.greetActions}>
          <Link href="/dashboard/jobs" className="btn btn-primary">Browse Jobs →</Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <MatchGauge score={currentUser.matchScore} size={100} />
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>AI Match Score</span>
            <span className={styles.statDetail}>Based on your profile & market fit</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>
            <span className={styles.statBig}>6</span>
            <span className={styles.statLabel}>New Matches</span>
          </div>
          <span className={`badge badge-success`}>+3 this week</span>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>
            <span className={styles.statBig}>92%</span>
            <span className={styles.statLabel}>Top Match</span>
          </div>
          <span className={`badge badge-accent`}>✦ AI Pick</span>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>
            <span className={styles.statBig}>4</span>
            <span className={styles.statLabel}>Applied</span>
          </div>
          <span className={`badge badge-primary`}>2 in review</span>
        </div>
      </div>

      <div className={styles.mainGrid}>
        {/* Recommended Jobs */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>✦ Recommended for You</h2>
            <Link href="/dashboard/jobs" className={styles.sectionLink}>View All →</Link>
          </div>
          <div className={styles.jobsGrid}>
            {loading ? (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : (
              jobs.slice(0, 3).map(job => (
                <JobCard key={job.id} job={job} />
              ))
            )}
          </div>
        </div>

        {/* Sidebar widgets */}
        <div className={styles.widgets}>
          {/* Profile Completion */}
          <div className={`card ${styles.widget}`}>
            <h3 className={styles.widgetTitle}>Profile Strength</h3>
            <div className={styles.progressContainer}>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${currentUser.profileCompletion}%` }} />
              </div>
              <span className={styles.progressLabel}>{currentUser.profileCompletion}%</span>
            </div>
            <div className={styles.completionList}>
              {completionItems.map(item => (
                <div key={item.label} className={styles.completionItem}>
                  <span className={item.done ? styles.checkDone : styles.checkPending}>
                    {item.done ? '✓' : '○'}
                  </span>
                  <span className={item.done ? styles.itemDone : ''}>{item.label}</span>
                </div>
              ))}
            </div>
            <Link href="/dashboard/profile" className="btn btn-secondary btn-sm" style={{ width: '100%', marginTop: 'var(--space-4)' }}>
              Complete Profile
            </Link>
          </div>

          {/* Quick Actions */}
          <div className={`card ${styles.widget}`}>
            <h3 className={styles.widgetTitle}>Quick Actions</h3>
            <div className={styles.quickActions}>
              {quickActions.map(action => (
                <Link key={action.title} href={action.href} className={styles.quickAction}>
                  <span className={styles.quickIcon} style={{ background: action.color }}>{action.icon}</span>
                  <div>
                    <span className={styles.quickTitle}>{action.title}</span>
                    <span className={styles.quickDesc}>{action.desc}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* AI Insight */}
          <div className={`card ${styles.widget} ${styles.insightWidget}`}>
            <div className={styles.insightHeader}>
              <span className={styles.insightIcon}>✦</span>
              <h3 className={styles.widgetTitle}>AI Insight</h3>
            </div>
            <p className={styles.insightText}>
              Adding <strong>Kubernetes</strong> to your skillset could increase your job matches by <strong>15%</strong>. Consider taking a certification course.
            </p>
            <Link href="/dashboard/insights" className={styles.insightLink}>View All Insights →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
