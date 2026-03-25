'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from '../auth.module.css';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Name is required';
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 8) errs.password = 'Minimum 8 characters';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      window.location.href = '/dashboard';
    }
  };

  const getPasswordStrength = () => {
    const len = form.password.length;
    if (len === 0) return { width: '0%', color: 'transparent', label: '' };
    if (len < 6) return { width: '25%', color: 'var(--color-error)', label: 'Weak' };
    if (len < 8) return { width: '50%', color: 'var(--color-warning)', label: 'Fair' };
    if (len < 12) return { width: '75%', color: 'var(--color-info)', label: 'Good' };
    return { width: '100%', color: 'var(--color-success)', label: 'Strong' };
  };

  const strength = getPasswordStrength();

  return (
    <div className={styles.authPage}>
      <div className={styles.authLeft}>
        <div className={styles.authLeftContent}>
          <div className={styles.authLogo}>
            <span>✦</span> JobMatch<span className={styles.ai}>AI</span>
          </div>
          <h2 className={styles.authWelcome}>Start your journey</h2>
          <p className={styles.authTagline}>Join 10,000+ professionals who found their dream job with AI-powered matching.</p>
          <div className={styles.authIllustration}>
            <div className={styles.illustCard}>
              <div className={styles.illustChecklist}>
                <div className={styles.checkItem}><span className={styles.checkDone}>✓</span> Upload Resume</div>
                <div className={styles.checkItem}><span className={styles.checkDone}>✓</span> AI Profile Analysis</div>
                <div className={styles.checkItem}><span className={styles.checkActive}>→</span> Get Matched</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.authRight}>
        <div className={styles.authForm}>
          <h1 className={styles.formTitle}>Create your account</h1>
          <p className={styles.formSubtext}>Already have an account? <Link href="/login" className={styles.formLink}>Sign in</Link></p>

          <div className={styles.socialButtons}>
            <button className={styles.socialBtn} type="button">
              <span>G</span> Continue with Google
            </button>
            <button className={styles.socialBtn} type="button">
              <span>in</span> Continue with LinkedIn
            </button>
          </div>

          <div className={styles.divider}>
            <span>or continue with email</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group" style={{ marginBottom: 'var(--space-4)' }}>
              <label className="input-label" htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                className={`input ${errors.name ? 'input-error' : ''}`}
                placeholder="Sarah Johnson"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <span className="input-error-text">{errors.name}</span>}
            </div>

            <div className="input-group" style={{ marginBottom: 'var(--space-4)' }}>
              <label className="input-label" htmlFor="signup-email">Email</label>
              <input
                id="signup-email"
                type="email"
                className={`input ${errors.email ? 'input-error' : ''}`}
                placeholder="sarah@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <span className="input-error-text">{errors.email}</span>}
            </div>

            <div className="input-group" style={{ marginBottom: 'var(--space-2)' }}>
              <label className="input-label" htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                className={`input ${errors.password ? 'input-error' : ''}`}
                placeholder="Min 8 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              {errors.password && <span className="input-error-text">{errors.password}</span>}
            </div>

            {form.password && (
              <div className={styles.passwordStrength}>
                <div className={styles.strengthBar}>
                  <div className={styles.strengthFill} style={{ width: strength.width, background: strength.color }} />
                </div>
                <span className={styles.strengthLabel} style={{ color: strength.color }}>{strength.label}</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
              Create Account →
            </button>

            <p className={styles.terms}>
              By creating an account, you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
