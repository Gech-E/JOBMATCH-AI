'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from '../auth.module.css';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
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

  return (
    <div className={styles.authPage}>
      <div className={styles.authLeft}>
        <div className={styles.authLeftContent}>
          <div className={styles.authLogo}>
            <span>✦</span> JobMatch<span className={styles.ai}>AI</span>
          </div>
          <h2 className={styles.authWelcome}>Welcome back!</h2>
          <p className={styles.authTagline}>Your AI-powered career assistant is ready to help you find the perfect match.</p>
          <div className={styles.authIllustration}>
            <div className={styles.illustCard}>
              <div className={styles.illustScore}>95%</div>
              <div>
                <div className={styles.illustTitle}>Perfect Match Found</div>
                <div className={styles.illustSub}>Senior Engineer at Google</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.authRight}>
        <div className={styles.authForm}>
          <h1 className={styles.formTitle}>Sign in to your account</h1>
          <p className={styles.formSubtext}>Don&apos;t have an account? <Link href="/signup" className={styles.formLink}>Sign up free</Link></p>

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
              <label className="input-label" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className={`input ${errors.email ? 'input-error' : ''}`}
                placeholder="sarah@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <span className="input-error-text">{errors.email}</span>}
            </div>

            <div className="input-group" style={{ marginBottom: 'var(--space-6)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label className="input-label" htmlFor="password">Password</label>
                <a href="#" className={styles.forgotLink}>Forgot?</a>
              </div>
              <input
                id="password"
                type="password"
                className={`input ${errors.password ? 'input-error' : ''}`}
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              {errors.password && <span className="input-error-text">{errors.password}</span>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 'var(--space-4)' }}>
              Sign In →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
