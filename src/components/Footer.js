import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>✦</span>
              <span className={styles.logoText}>JobMatch<span className={styles.logoAi}>AI</span></span>
            </div>
            <p className={styles.tagline}>Intelligent job matching powered by AI. Find your perfect career fit.</p>
            <div className={styles.social}>
              <a href="#" aria-label="Twitter">𝕏</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="GitHub">⌂</a>
            </div>
          </div>
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Product</h4>
            <Link href="/dashboard/jobs">Find Jobs</Link>
            <Link href="/dashboard/insights">AI Insights</Link>
            <Link href="/dashboard/profile">Profile</Link>
            <a href="#">Pricing</a>
          </div>
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
            <a href="#">Press</a>
          </div>
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© 2025 JobMatch AI. All rights reserved.</p>
          <p className={styles.madeWith}>Made with ✦ AI</p>
        </div>
      </div>
    </footer>
  );
}
