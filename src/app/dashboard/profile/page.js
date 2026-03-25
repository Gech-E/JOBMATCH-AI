'use client';
import { useState } from 'react';
import MatchGauge from '@/components/MatchGauge';
import { currentUser } from '@/data/mockData';
import styles from './profile.module.css';

export default function ProfilePage() {
  const [skills, setSkills] = useState(currentUser.skills);
  const [newSkill, setNewSkill] = useState('');
  const [editing, setEditing] = useState(null);

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill) => {
    setSkills(skills.filter(s => s !== skill));
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Your Profile</h1>
        <p className={styles.subtitle}>Keep your profile updated for better AI matching.</p>
      </div>

      <div className={styles.layout}>
        <div className={styles.mainCol}>
          {/* Profile Card */}
          <div className={`card ${styles.profileCard}`}>
            <div className={styles.profileHeader}>
              <div className={styles.avatar}>
                {currentUser.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className={styles.profileInfo}>
                <h2 className={styles.profileName}>{currentUser.name}</h2>
                <p className={styles.profileTitle}>{currentUser.title}</p>
                <p className={styles.profileLocation}>📍 {currentUser.location}</p>
              </div>
              <button className="btn btn-secondary btn-sm">Edit Profile</button>
            </div>
          </div>

          {/* Skills */}
          <div className={`card ${styles.section}`}>
            <h3 className={styles.sectionTitle}>Skills</h3>
            <div className={styles.tags}>
              {skills.map(skill => (
                <span key={skill} className={styles.tag}>
                  {skill}
                  <button className={styles.tagRemove} onClick={() => removeSkill(skill)} aria-label={`Remove ${skill}`}>×</button>
                </span>
              ))}
            </div>
            <div className={styles.tagInput}>
              <input className="input" placeholder="Add a skill..." value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addSkill()} />
              <button className="btn btn-primary btn-sm" onClick={addSkill}>Add</button>
            </div>
          </div>

          {/* Experience */}
          <div className={`card ${styles.section}`}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>Experience</h3>
              <button className="btn btn-ghost btn-sm">+ Add</button>
            </div>
            {currentUser.experience.map(exp => (
              <div key={exp.id} className={styles.expItem}>
                <div className={styles.expDot} />
                <div className={styles.expContent}>
                  <h4 className={styles.expTitle}>{exp.title}</h4>
                  <p className={styles.expCompany}>{exp.company} · {exp.location}</p>
                  <p className={styles.expDate}>{exp.startDate} — {exp.endDate}</p>
                  <p className={styles.expDesc}>{exp.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className={`card ${styles.section}`}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>Education</h3>
              <button className="btn btn-ghost btn-sm">+ Add</button>
            </div>
            {currentUser.education.map(edu => (
              <div key={edu.id} className={styles.eduItem}>
                <h4 className={styles.eduDegree}>{edu.degree}</h4>
                <p className={styles.eduSchool}>{edu.school} · {edu.year}</p>
              </div>
            ))}
          </div>

          {/* Resume Upload */}
          <div className={`card ${styles.section}`}>
            <h3 className={styles.sectionTitle}>Resume</h3>
            <div className={styles.uploadArea}>
              <span className={styles.uploadIcon}>📄</span>
              <h4>Upload your resume</h4>
              <p>Drag & drop your PDF/DOCX file here, or click to browse.</p>
              <button className="btn btn-secondary btn-sm">Browse Files</button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className={styles.sideCol}>
          {/* Profile Strength */}
          <div className={`card ${styles.strengthCard}`}>
            <h3 className={styles.sectionTitle}>Profile Strength</h3>
            <div className={styles.gaugeCenter}>
              <MatchGauge score={currentUser.profileCompletion} size={140} label="Complete" />
            </div>
            <p className={styles.strengthHint}>Complete your profile to unlock better job matches.</p>
          </div>

          {/* AI Suggestions */}
          <div className={`card ${styles.suggestCard}`}>
            <div className={styles.suggestHeader}>
              <span>✦</span>
              <h3 className={styles.sectionTitle}>AI Suggestions</h3>
            </div>
            <div className={styles.suggestions}>
              <div className={styles.suggestion}>
                <span className={styles.suggestIcon}>📈</span>
                <div>
                  <p className={styles.suggestText}>Add <strong>Kubernetes</strong> to boost matches by 15%</p>
                </div>
              </div>
              <div className={styles.suggestion}>
                <span className={styles.suggestIcon}>📝</span>
                <div>
                  <p className={styles.suggestText}>Write a professional summary to improve visibility</p>
                </div>
              </div>
              <div className={styles.suggestion}>
                <span className={styles.suggestIcon}>🔗</span>
                <div>
                  <p className={styles.suggestText}>Add a portfolio/GitHub link for engineering roles</p>
                </div>
              </div>
              <div className={styles.suggestion}>
                <span className={styles.suggestIcon}>🎓</span>
                <div>
                  <p className={styles.suggestText}>Add certifications to stand out (<strong>AWS</strong>, <strong>k8s</strong>)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Missing Skills */}
          <div className={`card`}>
            <h3 className={styles.sectionTitle}>Missing Skills</h3>
            <p className={styles.missingSub}>Skills in demand for your target roles</p>
            <div className={styles.missingSkills}>
              {currentUser.missingSkills.map(skill => (
                <div key={skill} className={styles.missingSkill}>
                  <span>{skill}</span>
                  <button className="btn btn-primary btn-sm" onClick={() => setSkills(prev => [...prev, skill])}>+ Add</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
