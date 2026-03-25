'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { testimonials } from '@/data/mockData';
import styles from './page.module.css';

export default function LandingPage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: '🎯',
      title: 'Smart Matching',
      description: 'Our AI analyzes your skills, experience, and preferences to find jobs that truly fit you — not just keyword matches.',
      gradient: 'linear-gradient(135deg, #6366F1, #8B5CF6)'
    },
    {
      icon: '📊',
      title: 'Skill Gap Analysis',
      description: 'Discover exactly which skills you need to develop and get personalized learning recommendations.',
      gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)'
    },
    {
      icon: '📄',
      title: 'Resume Insights',
      description: 'Get AI-powered feedback on your resume with actionable suggestions to stand out to employers.',
      gradient: 'linear-gradient(135deg, #A78BFA, #C4B5FD)'
    },
    {
      icon: '🚀',
      title: 'Career Trajectory',
      description: 'Visualize your career path with AI-predicted growth opportunities and industry trends.',
      gradient: 'linear-gradient(135deg, #4F46E5, #6366F1)'
    }
  ];

  const stats = [
    { value: '50K+', label: 'Jobs Matched' },
    { value: '95%', label: 'Match Accuracy' },
    { value: '10K+', label: 'Users Hired' },
    { value: '4.9★', label: 'User Rating' }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroGrid} />
        <div className={`container ${styles.heroContent}`}>
          <div className={`${styles.heroText} ${isVisible ? styles.visible : ''}`}>
            <div className={styles.heroBadge}>
              <span className={styles.heroBadgeDot} />
              Powered by Advanced AI
            </div>
            <h1 className={styles.heroTitle}>
              Find Jobs That<br />
              <span className={styles.heroGradient}>Fit You</span> — Powered<br />
              by AI
            </h1>
            <p className={styles.heroSubtext}>
              Stop scrolling through irrelevant listings. Our AI understands your unique
              skills and career goals to match you with opportunities that truly align.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/signup" className="btn btn-primary btn-lg">
                Get Started Free →
              </Link>
              <Link href="/signup" className="btn btn-secondary btn-lg">
                📄 Upload CV
              </Link>
            </div>
            <div className={styles.heroTrust}>
              <div className={styles.heroAvatars}>
                <span>👨‍💻</span><span>👩‍🔬</span><span>👨‍💼</span><span>👩‍💻</span>
              </div>
              <span className={styles.heroTrustText}>Join 10,000+ professionals who found their dream job</span>
            </div>
          </div>
          <div className={`${styles.heroVisual} ${isVisible ? styles.visible : ''}`}>
            <div className={styles.heroCard}>
              <div className={styles.heroCardHeader}>
                <span className={styles.heroCardDot} style={{ background: '#EF4444' }} />
                <span className={styles.heroCardDot} style={{ background: '#F59E0B' }} />
                <span className={styles.heroCardDot} style={{ background: '#10B981' }} />
              </div>
              <div className={styles.heroCardBody}>
                <div className={styles.heroMatchPreview}>
                  <div className={styles.heroScore}>95%</div>
                  <div>
                    <div className={styles.heroJobTitle}>Senior Full Stack Engineer</div>
                    <div className={styles.heroJobCompany}>Google · Mountain View</div>
                  </div>
                </div>
                <div className={styles.heroSkillsPreview}>
                  <span className={styles.heroSkillMatched}>React ✓</span>
                  <span className={styles.heroSkillMatched}>TypeScript ✓</span>
                  <span className={styles.heroSkillMatched}>Node.js ✓</span>
                </div>
                <div className={styles.heroAiInsight}>
                  <span>✦</span> "Your 5+ years of React and cloud experience make this a 95% match"
                </div>
              </div>
            </div>
            <div className={`${styles.floatingCard} ${styles.float1}`}>
              <span>🎯</span> New Match Found!
            </div>
            <div className={`${styles.floatingCard} ${styles.float2}`}>
              <span>📈</span> +15% Match Score
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map(stat => (
              <div key={stat.label} className={styles.statItem}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features} id="features">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>✦ Features</span>
            <h2 className={styles.sectionTitle}>Everything you need to<br /><span className={styles.heroGradient}>land your dream job</span></h2>
            <p className={styles.sectionSubtext}>Our AI-powered platform goes beyond simple keyword matching to understand the full picture of your career.</p>
          </div>
          <div className={styles.featuresGrid}>
            {features.map((feature, i) => (
              <div key={feature.title} className={styles.featureCard} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className={styles.featureIcon} style={{ background: feature.gradient }}>
                  {feature.icon}
                </div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDesc}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.howItWorks}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>✦ How It Works</span>
            <h2 className={styles.sectionTitle}>Three steps to your<br /><span className={styles.heroGradient}>perfect match</span></h2>
          </div>
          <div className={styles.stepsGrid}>
            {[
              { step: '01', title: 'Create your profile', desc: 'Upload your CV or build your profile. Our AI extracts and analyzes your skills, experience, and career goals.', icon: '📝' },
              { step: '02', title: 'AI analyzes & matches', desc: 'Our intelligent algorithms compare your profile against thousands of opportunities to find the best fits.', icon: '🧠' },
              { step: '03', title: 'Apply with confidence', desc: 'See exactly why each job matches you, understand skill gaps, and apply to roles where you\'ll thrive.', icon: '🚀' }
            ].map((item, i) => (
              <div key={item.step} className={styles.stepCard}>
                <span className={styles.stepNumber}>{item.step}</span>
                <span className={styles.stepIcon}>{item.icon}</span>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>✦ Testimonials</span>
            <h2 className={styles.sectionTitle}>Loved by job seekers<br /><span className={styles.heroGradient}>worldwide</span></h2>
          </div>
          <div className={styles.testimonialCards}>
            {testimonials.map((t, i) => (
              <div key={t.id} className={`${styles.testimonialCard} ${i === currentTestimonial ? styles.active : ''}`}>
                <div className={styles.testimonialStars}>{'⭐'.repeat(t.rating)}</div>
                <p className={styles.testimonialContent}>&ldquo;{t.content}&rdquo;</p>
                <div className={styles.testimonialAuthor}>
                  <span className={styles.testimonialAvatar}>{t.avatar}</span>
                  <div>
                    <p className={styles.testimonialName}>{t.name}</p>
                    <p className={styles.testimonialRole}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.testimonialDots}>
            {testimonials.map((_, i) => (
              <button key={i} className={`${styles.dot} ${i === currentTestimonial ? styles.dotActive : ''}`} onClick={() => setCurrentTestimonial(i)} aria-label={`Testimonial ${i + 1}`} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaGlow} />
            <h2 className={styles.ctaTitle}>Ready to find your perfect match?</h2>
            <p className={styles.ctaSubtext}>Join thousands of professionals who discovered their ideal career path with AI-powered matching.</p>
            <div className={styles.ctaButtons}>
              <Link href="/signup" className="btn btn-primary btn-lg">Get Started Free →</Link>
              <Link href="/dashboard" className="btn btn-secondary btn-lg">View Demo</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
