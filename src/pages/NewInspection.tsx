import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Leaf, Wrench, ChevronRight } from 'lucide-react';
import type { InspectionCategory } from '../types';
import { SITES, INSPECTORS } from '../utils/seedData';
import { TEMPLATES } from '../utils/templates';
import styles from './NewInspection.module.css';

interface NewInspectionProps {
  onCreate: (siteId: string, inspectorId: string, category: InspectionCategory) => { id: string };
}

const CATEGORIES: { id: InspectionCategory; label: string; icon: typeof ShieldAlert; description: string }[] = [
  {
    id: 'safety',
    label: 'Safety',
    icon: ShieldAlert,
    description: 'Emergency exits, fire suppression, PPE, electrical grounding, hazmat storage.',
  },
  {
    id: 'environmental',
    label: 'Environmental',
    icon: Leaf,
    description: 'Spill containment, waste labeling, stormwater controls, air emissions.',
  },
  {
    id: 'equipment',
    label: 'Equipment',
    icon: Wrench,
    description: 'Machinery guards, LOTO compliance, crane load tests, calibration records.',
  },
];

export function NewInspection({ onCreate }: NewInspectionProps) {
  const navigate = useNavigate();
  const [siteId, setSiteId] = useState('');
  const [inspectorId, setInspectorId] = useState('');
  const [category, setCategory] = useState<InspectionCategory | ''>('');
  const [error, setError] = useState('');

  const selectedCategory = category as InspectionCategory;
  const itemCount = category ? TEMPLATES[selectedCategory].length : 0;
  const photoCount = category
    ? TEMPLATES[selectedCategory].filter((t) => t.photoRequired).length
    : 0;

  const handleStart = () => {
    if (!siteId || !inspectorId || !category) {
      setError('Please fill in all fields before starting.');
      return;
    }
    setError('');
    const { id } = onCreate(siteId, inspectorId, selectedCategory);
    navigate(`/inspection/${id}`);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>New Inspection</h1>
        <p className={styles.sub}>Select a site, inspector, and inspection type to begin.</p>
      </div>

      <div className={styles.form}>
        {/* Site */}
        <div className={styles.field}>
          <label className={styles.label}>Site</label>
          <select
            className={styles.select}
            value={siteId}
            onChange={(e) => setSiteId(e.target.value)}
          >
            <option value="">— Select a site —</option>
            {SITES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} · {s.location}
              </option>
            ))}
          </select>
        </div>

        {/* Inspector */}
        <div className={styles.field}>
          <label className={styles.label}>Inspector</label>
          <select
            className={styles.select}
            value={inspectorId}
            onChange={(e) => setInspectorId(e.target.value)}
          >
            <option value="">— Select an inspector —</option>
            {INSPECTORS.map((i) => (
              <option key={i.id} value={i.id}>
                {i.name} · {i.badge}
              </option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div className={styles.field}>
          <label className={styles.label}>Inspection Type</label>
          <div className={styles.categoryGrid}>
            {CATEGORIES.map(({ id, label, icon: Icon, description }) => (
              <button
                key={id}
                className={`${styles.categoryCard} ${category === id ? styles.selected : ''} ${styles[`cat_${id}`]}`}
                onClick={() => setCategory(id)}
              >
                <Icon size={22} className={styles.catIcon} />
                <span className={styles.catLabel}>{label}</span>
                <span className={styles.catDesc}>{description}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        {category && (
          <div className={styles.preview}>
            <span className={styles.previewItem}>
              <strong>{itemCount}</strong> checklist items
            </span>
            <span className={styles.dot}>·</span>
            <span className={styles.previewItem}>
              <strong>{photoCount}</strong> require photos
            </span>
          </div>
        )}

        {error && <p className={styles.error}>{error}</p>}

        <button className={styles.startBtn} onClick={handleStart}>
          <span>Start Inspection</span>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
