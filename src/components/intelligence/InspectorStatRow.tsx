import type { InspectorStats } from '../../types';
import styles from './InspectorStatRow.module.css';

interface InspectorStatRowProps {
  stats: InspectorStats;
}

export function InspectorStatRow({ stats }: InspectorStatRowProps) {
  const { inspector, totalInspections, avgFlagsPerInspection, comparedToAvg } = stats;

  const ratio = comparedToAvg;
  const isOutlier = ratio >= 1.8;
  const isLow = ratio <= 0.4;

  const ratioLabel = ratio.toFixed(1) + '×';
  const ratioClass = isOutlier ? 'high' : isLow ? 'low' : 'normal';

  // Bar width: 1x avg = 50%, capped at 100%
  const barWidth = Math.min((ratio / 3) * 100, 100);

  return (
    <div className={styles.row}>
      <div className={styles.left}>
        <div className={styles.avatar}>
          {inspector.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
        </div>
        <div className={styles.info}>
          <span className={styles.name}>{inspector.name}</span>
          <span className={styles.badge}>{inspector.badge} · {inspector.region}</span>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.barSection}>
          <div className={styles.barTrack}>
            {/* avg line */}
            <div className={styles.avgLine} style={{ left: '33.3%' }} />
            <div
              className={`${styles.barFill} ${styles[ratioClass]}`}
              style={{ width: `${barWidth}%` }}
            />
          </div>
          <div className={styles.barLabels}>
            <span className={styles.barLabelLeft}>0</span>
            <span className={styles.avgMark}>avg</span>
            <span className={styles.barLabelRight}>3×</span>
          </div>
        </div>

        <div className={styles.stats}>
          <span className={`${styles.ratio} ${styles[ratioClass]}`}>{ratioLabel}</span>
          <span className={styles.inspCount}>{totalInspections} insp.</span>
          <span className={styles.flagAvg}>{avgFlagsPerInspection.toFixed(1)} flags/insp</span>
        </div>

        {(isOutlier || isLow) && (
          <span className={`${styles.outlierBadge} ${styles[ratioClass]}`}>
            {isOutlier ? '⚠ OUTLIER' : '↓ LOW'}
          </span>
        )}
      </div>
    </div>
  );
}
