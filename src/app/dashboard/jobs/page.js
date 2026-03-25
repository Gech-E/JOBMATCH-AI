'use client';
import { useState } from 'react';
import JobCard from '@/components/JobCard';
import Modal from '@/components/Modal';
import { jobs } from '@/data/mockData';
import styles from './jobs.module.css';

export default function JobsPage() {
  const [filters, setFilters] = useState({ location: '', remote: '', salaryMin: '', search: '' });
  const [selectedJob, setSelectedJob] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);

  const filteredJobs = jobs.filter(job => {
    if (filters.search && !job.title.toLowerCase().includes(filters.search.toLowerCase()) && !job.company.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.remote && job.remote !== filters.remote) return false;
    if (filters.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    return true;
  });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Find Your Perfect Match</h1>
          <p className={styles.subtitle}>{filteredJobs.length} jobs matched to your profile</p>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Filters */}
        <aside className={styles.filters}>
          <h3 className={styles.filterTitle}>Filters</h3>

          <div className="input-group" style={{ marginBottom: 'var(--space-4)' }}>
            <label className="input-label">Search</label>
            <input className="input" placeholder="Job title or company" value={filters.search}
              onChange={e => setFilters({...filters, search: e.target.value})} />
          </div>

          <div className="input-group" style={{ marginBottom: 'var(--space-4)' }}>
            <label className="input-label">Location</label>
            <input className="input" placeholder="City or state" value={filters.location}
              onChange={e => setFilters({...filters, location: e.target.value})} />
          </div>

          <div className="input-group" style={{ marginBottom: 'var(--space-4)' }}>
            <label className="input-label">Work Type</label>
            <select className="input" value={filters.remote}
              onChange={e => setFilters({...filters, remote: e.target.value})}>
              <option value="">All</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Onsite">Onsite</option>
            </select>
          </div>

          <button className="btn btn-ghost btn-sm" onClick={() => setFilters({ location: '', remote: '', salaryMin: '', search: '' })}
            style={{ width: '100%' }}>
            Clear Filters
          </button>
        </aside>

        {/* Job List */}
        <div className={styles.jobList}>
          {filteredJobs.map(job => (
            <JobCard key={job.id} job={job}
              onClick={() => setSelectedJob(job)}
              onSave={(id) => setSavedJobs(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id])} />
          ))}
          {filteredJobs.length === 0 && (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>🔍</span>
              <h3>No jobs found</h3>
              <p>Try adjusting your filters to see more results.</p>
            </div>
          )}
        </div>
      </div>

      {/* Job Detail Modal */}
      <Modal isOpen={!!selectedJob} onClose={() => setSelectedJob(null)} title={selectedJob?.title} size="lg">
        {selectedJob && (
          <div className={styles.jobDetail}>
            <div className={styles.detailHeader}>
              <span className={styles.detailLogo}>{selectedJob.companyLogo}</span>
              <div>
                <h2 className={styles.detailTitle}>{selectedJob.title}</h2>
                <p className={styles.detailCompany}>{selectedJob.company} · {selectedJob.location}</p>
              </div>
              <div className={styles.detailScore}>
                <span className={styles.scoreNum}>{selectedJob.matchScore}%</span>
                <span className={styles.scoreLabel}>Match</span>
              </div>
            </div>

            <div className={styles.detailMeta}>
              <span className={`badge badge-primary`}>{selectedJob.type}</span>
              <span className={`badge badge-accent`}>{selectedJob.remote}</span>
              <span className={`badge badge-success`}>{selectedJob.salary}</span>
            </div>

            <div className={styles.detailSection}>
              <h3>About this role</h3>
              <p>{selectedJob.description}</p>
            </div>

            <div className={styles.detailSection}>
              <h3>Skills</h3>
              <div className={styles.detailSkills}>
                {selectedJob.matchedSkills?.map(s => <span key={s} className={`badge badge-success`}>{s} ✓</span>)}
                {selectedJob.missingSkills?.map(s => <span key={s} className={`badge badge-warning`}>{s} ✗</span>)}
              </div>
            </div>

            <div className={`${styles.detailSection} ${styles.whyMatch}`}>
              <h3>✦ Why This Job Matches You</h3>
              <p>{selectedJob.whyMatch}</p>
            </div>

            {selectedJob.benefits && (
              <div className={styles.detailSection}>
                <h3>Benefits</h3>
                <div className={styles.benefits}>
                  {selectedJob.benefits.map(b => <span key={b} className={styles.benefit}>✓ {b}</span>)}
                </div>
              </div>
            )}

            <div className={styles.detailActions}>
              <button className="btn btn-primary btn-lg">Apply Now →</button>
              <button className="btn btn-secondary btn-lg">♡ Save Job</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
