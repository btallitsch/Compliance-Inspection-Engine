import { AlertTriangle, Info, Zap, TrendingUp } from 'lucide-react';
import type { Insight } from '../../types';
import { SITES, INSPECTORS } from '../../utils/seedData';
import { formatRelativeDate } from '../../utils/analytics';
import styles from './InsightCard.module.css';

interface InsightCardProps {
  insight: Insight;
}

const severityMeta = {
  critical: { icon: Zap, cls: 'critical', label: 'CRITICAL' },
  warning: { icon: AlertTriangle, cls: 'warning', label: 'WARNING' },
  info: { icon: Info, cls: 'info', label: 'INFO' },
};

const typeMeta = {
  'site-failure-pattern': { icon: TrendingUp, label: 'Site Pattern' },
  'inspector-outlier': { icon: AlertTriangle, label: 'Inspector Outlier' },
  'category-risk': { icon: Zap, label: 'Category Risk' },
  'recent-trend': { icon: TrendingUp, label: 'Recent Trend' },
};

export function InsightCard({ insight }: InsightCardProps) {
  const sev = severityMeta[insight.severity];
  const SevIcon = sev.icon;
  const typeInfo = typeMeta[insight.type];

  const relatedSite = insight.relatedSiteId
    ? SITES.find((s) => s.id === insight.relatedSiteId)
    : null;
  const relatedInspector = insight.relatedInspectorId
    ? INSPECTORS.find((i) => i.id === insight.relatedInspectorId)
    : null;

  return (
    <div className={`${styles.card} ${styles[sev.cls]}`}>
      <div className={styles.header}>
        <div className={styles.badges}>
          <span className={`${styles.severityBadge} ${styles[sev.cls]}`}>
            <SevIcon size={10} />
            {sev.label}
          </span>
          <span className={styles.typeBadge}>{typeInfo.label}</span>
        </div>
        {insight.metric && (
          <span className={styles.metric}>{insight.metric}</span>
        )}
      </div>

      <h3 className={styles.title}>{insight.title}</h3>
      <p className={styles.message}>{insight.message}</p>

      <div className={styles.footer}>
        <div className={styles.related}>
          {relatedSite && (
            <span className={styles.relatedItem}>
              📍 {relatedSite.name}
            </span>
          )}
          {relatedInspector && (
            <span className={styles.relatedItem}>
              👤 {relatedInspector.name} · {relatedInspector.badge}
            </span>
          )}
        </div>
        <span className={styles.time}>{formatRelativeDate(insight.generatedAt)}</span>
      </div>
    </div>
  );
}
