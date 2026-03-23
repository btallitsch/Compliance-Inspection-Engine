import { useNavigate } from 'react-router-dom';
import { CheckCircle, AlertTriangle, Clock, Trash2, ChevronRight } from 'lucide-react';
import type { Inspection } from '../../types';
import { SITES, INSPECTORS } from '../../utils/seedData';
import { formatRelativeDate, categoryLabel } from '../../utils/analytics';
import styles from './InspectionRow.module.css';

interface InspectionRowProps {
  inspection: Inspection;
  onDelete?: (id: string) => void;
}

const statusMeta = {
  complete: { icon: CheckCircle, label: 'Complete', cls: 'complete' },
  flagged: { icon: AlertTriangle, label: 'Flagged', cls: 'flagged' },
  'in-progress': { icon: Clock, label: 'In Progress', cls: 'inProgress' },
};

export function InspectionRow({ inspection, onDelete }: InspectionRowProps) {
  const navigate = useNavigate();
  const site = SITES.find((s) => s.id === inspection.siteId);
  const inspector = INSPECTORS.find((i) => i.id === inspection.inspectorId);
  const meta = statusMeta[inspection.status];
  const Icon = meta.icon;

  const passCount = inspection.items.filter((i) => i.status === 'pass').length;
  const failCount = inspection.items.filter((i) => i.status === 'fail').length;
  const total = inspection.items.length;

  const handleClick = () => {
    if (inspection.status === 'in-progress') {
      navigate(`/inspection/${inspection.id}`);
    }
  };

  return (
    <div
      className={`${styles.row} ${inspection.status === 'in-progress' ? styles.clickable : ''}`}
      onClick={handleClick}
    >
      <div className={styles.left}>
        <div className={`${styles.statusBadge} ${styles[meta.cls]}`}>
          <Icon size={11} />
          <span>{meta.label}</span>
        </div>
        <div className={styles.info}>
          <span className={styles.siteName}>{site?.name ?? 'Unknown Site'}</span>
          <span className={styles.meta}>
            <span className={`${styles.category} ${styles[`cat_${inspection.category}`]}`}>
              {categoryLabel(inspection.category)}
            </span>
            <span>·</span>
            <span>{inspector?.name ?? 'Unknown'}</span>
            <span>·</span>
            <span>{formatRelativeDate(inspection.createdAt)}</span>
          </span>
        </div>
      </div>

      <div className={styles.right}>
        {total > 0 && (
          <div className={styles.progress}>
            <span className={styles.passCount}>{passCount} pass</span>
            <span className={styles.failCount}>{failCount} fail</span>
            <div className={styles.bar}>
              <div
                className={styles.barFill}
                style={{ width: `${(passCount / total) * 100}%` }}
              />
            </div>
          </div>
        )}

        <div className={styles.actions}>
          {onDelete && inspection.status !== 'in-progress' && (
            <button
              className={styles.deleteBtn}
              onClick={(e) => { e.stopPropagation(); onDelete(inspection.id); }}
              aria-label="Delete"
            >
              <Trash2 size={14} />
            </button>
          )}
          {inspection.status === 'in-progress' && (
            <ChevronRight size={16} className={styles.chevron} />
          )}
        </div>
      </div>
    </div>
  );
}
