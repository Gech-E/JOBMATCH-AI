'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      setIsDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} role="navigation" aria-label="Main navigation">
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="JobMatch AI Home">
          <span className={styles.logoIcon}>✦</span>
          <span className={styles.logoText}>JobMatch<span className={styles.logoAi}>AI</span></span>
        </Link>

        <div className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          <Link href="/" className={styles.link} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/dashboard" className={styles.link} onClick={() => setMenuOpen(false)}>Dashboard</Link>
          <Link href="/dashboard/jobs" className={styles.link} onClick={() => setMenuOpen(false)}>Find Jobs</Link>
          <Link href="/dashboard/insights" className={styles.link} onClick={() => setMenuOpen(false)}>AI Insights</Link>
        </div>

        <div className={styles.actions}>
          <button onClick={toggleTheme} className={styles.themeBtn} aria-label="Toggle dark mode">
            {isDark ? '☀️' : '🌙'}
          </button>
          <Link href="/login" className={`btn btn-ghost ${styles.loginBtn}`}>Log In</Link>
          <Link href="/signup" className="btn btn-primary">Get Started</Link>
          <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            <span className={`${styles.hamburgerLine} ${menuOpen ? styles.open : ''}`} />
            <span className={`${styles.hamburgerLine} ${menuOpen ? styles.open : ''}`} />
            <span className={`${styles.hamburgerLine} ${menuOpen ? styles.open : ''}`} />
          </button>
        </div>
      </div>
    </nav>
  );
}
