import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, LayoutDashboard, ClipboardCheck, BrainCircuit, Menu, X } from 'lucide-react';
import { useState } from 'react';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/inspect', label: 'New Inspection', icon: ClipboardCheck },
  { path: '/intelligence', label: 'Intelligence', icon: BrainCircuit },
];

export function Header() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <ShieldCheck size={22} className={styles.brandIcon} />
          <span className={styles.brandName}>
            COMPLIANCE<span className={styles.brandAccent}> ENGINE</span>
          </span>
        </Link>

        <nav className={styles.nav}>
          {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`${styles.navLink} ${location.pathname === path ? styles.active : ''}`}
            >
              <Icon size={15} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <button
          className={styles.mobileToggle}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className={styles.mobileNav}>
          {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`${styles.mobileNavLink} ${location.pathname === path ? styles.active : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <Icon size={15} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
