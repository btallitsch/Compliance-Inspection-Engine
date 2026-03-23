import type { SiteStats } from '../../types';
import { formatRelativeDate, categoryLabel } from '../../utils/analytics';
import styles from './SiteStatRow.module.css';

interface SiteStatRowProps {
  stats: SiteStats;
}

export function SiteStatRow({ stats }: SiteStatRowProps) {
  const { site, totalInspections, failRate, lastInspectedAt } = stats;
  const pct = Math.round(failRate * 100);

  const riskLevel =
    pct >= 50 ? 'critical' : pct >= 30 ? 'warning' : pct >= 10 ? 'moderate' : 'good';

  const riskLabels: Record<string, string> = {
    critical: 'CRITICAL',
    warning: 'ELEVATED',
    moderate: 'MODERATE',
    good: 'LOW',
  };

  return (
    <div className={styles.row}>
      <div className={styles.left}>
        <div className={styles.nameBlock}>
          <span className={styles.name}>{site.name}</span>
          <span className={styles.location}>{site.location}</span>
        </div>
        <span className={`${styles.category} ${styles[`cat_${site.category}`]}`}>
          {categoryLabel(site.category)}
        </span>
      </div>

      <div className={styles.right}>
        <div className={styles.barWrap}>
          <div className={styles.barTrack}>
            <div
              className={`${styles.barFill} ${styles[riskLevel]}`}
              style={{ width: `${Math.min(pct, 100)}%` }}
            />
          </div>
          <span className={`${styles.pct} ${styles[riskLevel]}`}>{pct}%</span>
        </div>

        <span className={`${styles.riskBadge} ${styles[riskLevel]}`}>
          {riskLabels[riskLevel]}
        </span>

        <div className={styles.meta}>
          <span>{totalInspections} inspection{totalInspections !== 1 ? 's' : ''}</span>
          {lastInspectedAt && (
            <span className={styles.lastSeen}>{formatRelativeDate(lastInspectedAt)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
