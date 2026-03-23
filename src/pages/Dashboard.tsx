import { Link } from 'react-router-dom';
import {
  ClipboardCheck,
  AlertTriangle,
  CheckCircle,
  Activity,
  Plus,
  Clock,
} from 'lucide-react';
import { StatCard } from '../components/dashboard/StatCard';
import { InspectionRow } from '../components/dashboard/InspectionRow';
import type { Inspection } from '../types';
import { useAnalytics } from '../hooks/useAnalytics';
import styles from './Dashboard.module.css';

interface DashboardProps {
  inspections: Inspection[];
  onDelete: (id: string) => void;
}

export function Dashboard({ inspections, onDelete }: DashboardProps) {
  const { summary } = useAnalytics(inspections);

  const inProgress = inspections.filter((i) => i.status === 'in-progress');
  const completed = inspections
    .filter((i) => i.status !== 'in-progress')
    .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0));

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div>
          <h1 className={styles.heroTitle}>Inspection Dashboard</h1>
          <p className={styles.heroSub}>Never miss a checklist item again.</p>
        </div>
        <Link to="/inspect" className={styles.newBtn}>
          <Plus size={16} />
          New Inspection
        </Link>
      </div>

      <div className={styles.stats}>
        <StatCard
          label="Total Inspections"
          value={summary.totalInspections}
          icon={<ClipboardCheck size={20} />}
          variant="default"
        />
        <StatCard
          label="Flagged"
          value={summary.flaggedInspections}
          icon={<AlertTriangle size={20} />}
          variant={summary.flaggedInspections > 0 ? 'danger' : 'default'}
          sub="require remediation"
        />
        <StatCard
          label="In Progress"
          value={summary.inProgressCount}
          icon={<Clock size={20} />}
          variant={summary.inProgressCount > 0 ? 'warning' : 'default'}
        />
        <StatCard
          label="Global Fail Rate"
          value={`${Math.round(summary.globalFailRate * 100)}%`}
          icon={<Activity size={20} />}
          variant={
            summary.globalFailRate >= 0.4
              ? 'danger'
              : summary.globalFailRate >= 0.2
              ? 'warning'
              : 'success'
          }
          sub="across all items"
        />
      </div>

      {inProgress.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <Clock size={15} />
              In Progress
            </h2>
            <span className={styles.sectionCount}>{inProgress.length}</span>
          </div>
          <div className={styles.panel}>
            {inProgress.map((i) => (
              <InspectionRow key={i.id} inspection={i} />
            ))}
          </div>
        </section>
      )}

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <CheckCircle size={15} />
            Completed Inspections
          </h2>
          <span className={styles.sectionCount}>{completed.length}</span>
        </div>
        <div className={styles.panel}>
          {completed.length === 0 ? (
            <div className={styles.empty}>
              <ClipboardCheck size={32} />
              <p>No completed inspections yet.</p>
              <Link to="/inspect" className={styles.emptyLink}>
                Start your first inspection →
              </Link>
            </div>
          ) : (
            completed.map((i) => (
              <InspectionRow key={i.id} inspection={i} onDelete={onDelete} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
