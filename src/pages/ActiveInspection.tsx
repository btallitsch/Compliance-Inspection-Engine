import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  Camera,
  AlertTriangle,
  Flag,
} from 'lucide-react';
import { ChecklistItemCard } from '../components/inspection/ChecklistItemCard';
import type { Inspection, ChecklistItem } from '../types';
import { SITES, INSPECTORS } from '../utils/seedData';
import { categoryLabel, formatDate } from '../utils/analytics';
import styles from './ActiveInspection.module.css';

interface ActiveInspectionProps {
  getInspection: (id: string) => Inspection | null;
  onUpdateItem: (
    inspectionId: string,
    itemId: string,
    patch: Partial<ChecklistItem>
  ) => void;
  onComplete: (inspectionId: string) => void;
}

export function ActiveInspection({
  getInspection,
  onUpdateItem,
  onComplete,
}: ActiveInspectionProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);

  const inspection = id ? getInspection(id) : null;

  if (!inspection) {
    return (
      <div className={styles.notFound}>
        <p>Inspection not found.</p>
        <button onClick={() => navigate('/')}>← Back to dashboard</button>
      </div>
    );
  }

  if (inspection.status !== 'in-progress') {
    navigate('/');
    return null;
  }

  const site = SITES.find((s) => s.id === inspection.siteId);
  const inspector = INSPECTORS.find((i) => i.id === inspection.inspectorId);

  const items = inspection.items;
  const passCount = items.filter((i) => i.status === 'pass').length;
  const failCount = items.filter((i) => i.status === 'fail').length;
  const pendingCount = items.filter((i) => i.status === 'pending').length;
  const progress = ((passCount + failCount) / items.length) * 100;

  // Validation: are there any pending items or missing required photos?
  const missingPhotos = items.filter(
    (i) => i.photoRequired && !i.photoDataUrl && i.status !== 'pending'
  );
  const canComplete = pendingCount === 0;

  const handleComplete = () => {
    if (!canComplete) return;
    if (!confirming) {
      setConfirming(true);
      return;
    }
    onComplete(inspection.id);
    navigate('/');
  };

  return (
    <div className={styles.page}>
      {/* Sticky toolbar */}
      <div className={styles.toolbar}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          <ArrowLeft size={15} />
          Dashboard
        </button>

        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>

        <span className={styles.progressLabel}>{Math.round(progress)}%</span>
      </div>

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerMain}>
          <div>
            <span className={`${styles.categoryTag} ${styles[`cat_${inspection.category}`]}`}>
              {categoryLabel(inspection.category)} Inspection
            </span>
            <h1 className={styles.siteName}>{site?.name ?? 'Unknown Site'}</h1>
            <p className={styles.meta}>
              {site?.location} · {inspector?.name} ({inspector?.badge}) · {formatDate(inspection.createdAt)}
            </p>
          </div>

          <div className={styles.counts}>
            <div className={styles.countItem}>
              <CheckCircle2 size={14} className={styles.iconPass} />
              <span className={styles.countNum}>{passCount}</span>
              <span className={styles.countLabel}>Pass</span>
            </div>
            <div className={styles.countItem}>
              <XCircle size={14} className={styles.iconFail} />
              <span className={styles.countNum}>{failCount}</span>
              <span className={styles.countLabel}>Fail</span>
            </div>
            <div className={styles.countItem}>
              <Clock size={14} className={styles.iconPending} />
              <span className={styles.countNum}>{pendingCount}</span>
              <span className={styles.countLabel}>Pending</span>
            </div>
          </div>
        </div>
      </div>

      {/* Warnings */}
      {missingPhotos.length > 0 && (
        <div className={styles.photoWarning}>
          <Camera size={14} />
          <span>
            {missingPhotos.length} item{missingPhotos.length > 1 ? 's' : ''} require
            photos that haven't been attached yet.
          </span>
        </div>
      )}

      {/* Checklist */}
      <div className={styles.checklist}>
        {items.map((item, idx) => (
          <ChecklistItemCard
            key={item.id}
            item={item}
            index={idx + 1}
            onUpdate={(itemId, patch) => onUpdateItem(inspection.id, itemId, patch)}
          />
        ))}
      </div>

      {/* Footer action */}
      <div className={styles.footer}>
        {pendingCount > 0 && (
          <p className={styles.footerHint}>
            <AlertTriangle size={13} />
            {pendingCount} item{pendingCount > 1 ? 's' : ''} still pending — mark all
            items pass or fail to submit.
          </p>
        )}

        {confirming && (
          <div className={styles.confirmBox}>
            <Flag size={14} />
            <span>
              {failCount > 0
                ? `This inspection will be marked FLAGGED with ${failCount} failing item${failCount > 1 ? 's' : ''}.`
                : 'All items passed. This inspection will be marked COMPLETE.'}
            </span>
          </div>
        )}

        <div className={styles.footerActions}>
          {confirming && (
            <button
              className={styles.cancelBtn}
              onClick={() => setConfirming(false)}
            >
              Cancel
            </button>
          )}
          <button
            className={`${styles.submitBtn} ${!canComplete ? styles.disabled : ''} ${failCount > 0 && confirming ? styles.flagged : ''}`}
            onClick={handleComplete}
            disabled={!canComplete}
          >
            {confirming
              ? failCount > 0
                ? 'Confirm & Flag'
                : 'Confirm & Complete'
              : 'Submit Inspection'}
          </button>
        </div>
      </div>
    </div>
  );
}
