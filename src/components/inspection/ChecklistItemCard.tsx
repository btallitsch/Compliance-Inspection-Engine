import { useState, useRef } from 'react';
import {
  CheckCircle2,
  XCircle,
  Circle,
  Camera,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from 'lucide-react';
import type { ChecklistItem, ChecklistItemStatus } from '../../types';
import styles from './ChecklistItemCard.module.css';

interface ChecklistItemCardProps {
  item: ChecklistItem;
  index: number;
  onUpdate: (itemId: string, patch: Partial<ChecklistItem>) => void;
}

export function ChecklistItemCard({ item, index, onUpdate }: ChecklistItemCardProps) {
  const [expanded, setExpanded] = useState(item.status === 'fail' || item.status === 'pending');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleStatus = (status: ChecklistItemStatus) => {
    onUpdate(item.id, { status });
    if (status !== 'fail') {
      setExpanded(false);
    } else {
      setExpanded(true);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdate(item.id, { photoDataUrl: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const statusIcon = {
    pass: <CheckCircle2 size={18} className={styles.iconPass} />,
    fail: <XCircle size={18} className={styles.iconFail} />,
    pending: <Circle size={18} className={styles.iconPending} />,
  }[item.status];

  const needsPhoto = item.photoRequired && !item.photoDataUrl;

  return (
    <div className={`${styles.card} ${styles[item.status]}`}>
      <div className={styles.header} onClick={() => setExpanded(!expanded)}>
        <span className={styles.index}>{String(index).padStart(2, '0')}</span>
        <div className={styles.titleWrap}>
          <span className={styles.title}>{item.label}</span>
          {item.photoRequired && (
            <span className={`${styles.photoBadge} ${needsPhoto && item.status !== 'pending' ? styles.photoMissing : ''}`}>
              <Camera size={10} />
              {item.photoDataUrl ? 'Photo attached' : 'Photo required'}
            </span>
          )}
        </div>

        <div className={styles.controls}>
          <button
            className={`${styles.statusBtn} ${item.status === 'pass' ? styles.activePass : ''}`}
            onClick={(e) => { e.stopPropagation(); handleStatus('pass'); }}
            title="Pass"
          >
            <CheckCircle2 size={16} />
          </button>
          <button
            className={`${styles.statusBtn} ${item.status === 'fail' ? styles.activeFail : ''}`}
            onClick={(e) => { e.stopPropagation(); handleStatus('fail'); }}
            title="Fail"
          >
            <XCircle size={16} />
          </button>
          <div className={styles.statusIcon}>{statusIcon}</div>
          <button className={styles.expandBtn}>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className={styles.body}>
          {item.description && (
            <p className={styles.description}>{item.description}</p>
          )}

          {item.status === 'fail' && (
            <div className={styles.failWarning}>
              <AlertCircle size={13} />
              <span>This item is flagged. Add notes and attach required evidence.</span>
            </div>
          )}

          <div className={styles.notesWrap}>
            <label className={styles.notesLabel}>Inspector Notes</label>
            <textarea
              className={styles.notes}
              placeholder="Describe the condition, deficiency, or observation..."
              value={item.notes}
              rows={3}
              onChange={(e) => onUpdate(item.id, { notes: e.target.value })}
            />
          </div>

          {item.photoRequired && (
            <div className={styles.photoWrap}>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                capture="environment"
                style={{ display: 'none' }}
                onChange={handlePhotoUpload}
              />
              {item.photoDataUrl ? (
                <div className={styles.photoPreview}>
                  <img src={item.photoDataUrl} alt="Inspection photo" className={styles.photo} />
                  <button
                    className={styles.retakeBtn}
                    onClick={() => fileRef.current?.click()}
                  >
                    Retake Photo
                  </button>
                </div>
              ) : (
                <button
                  className={`${styles.photoBtn} ${needsPhoto ? styles.photoBtnRequired : ''}`}
                  onClick={() => fileRef.current?.click()}
                >
                  <Camera size={16} />
                  <span>Attach Photo</span>
                  {needsPhoto && <span className={styles.requiredDot} />}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
