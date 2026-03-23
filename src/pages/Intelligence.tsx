import { BrainCircuit, TriangleAlert, MapPin, Users } from 'lucide-react';
import { InsightCard } from '../components/intelligence/InsightCard';
import { SiteStatRow } from '../components/intelligence/SiteStatRow';
import { InspectorStatRow } from '../components/intelligence/InspectorStatRow';
import type { Inspection } from '../types';
import { useAnalytics } from '../hooks/useAnalytics';
import styles from './Intelligence.module.css';

interface IntelligenceProps {
  inspections: Inspection[];
}

export function Intelligence({ inspections }: IntelligenceProps) {
  const { siteStats, inspectorStats, insights } = useAnalytics(inspections);

  const criticalInsights = insights.filter((i) => i.severity === 'critical');
  const otherInsights = insights.filter((i) => i.severity !== 'critical');

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroIcon}>
          <BrainCircuit size={20} />
        </div>
        <div>
          <h1 className={styles.heroTitle}>Intelligence Layer</h1>
          <p className={styles.heroSub}>
            Pattern analysis across all inspections, sites, and inspectors.
          </p>
        </div>
      </div>

      {/* Insights */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <TriangleAlert size={14} />
            AI-Generated Insights
          </h2>
          <span className={styles.sectionCount}>{insights.length}</span>
        </div>

        {insights.length === 0 ? (
          <div className={styles.empty}>
            <BrainCircuit size={32} />
            <p>Not enough data yet. Complete more inspections to generate insights.</p>
          </div>
        ) : (
          <div className={styles.insightsGrid}>
            {criticalInsights.length > 0 && (
              <div className={styles.criticalGroup}>
                {criticalInsights.map((insight) => (
                  <InsightCard key={insight.id} insight={insight} />
                ))}
              </div>
            )}
            {otherInsights.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        )}
      </section>

      {/* Site Performance */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <MapPin size={14} />
            Site Failure Rates
          </h2>
          <span className={styles.sectionCount}>{siteStats.length} sites</span>
        </div>
        <div className={styles.panel}>
          {siteStats
            .sort((a, b) => b.failRate - a.failRate)
            .map((stats) => (
              <SiteStatRow key={stats.site.id} stats={stats} />
            ))}
        </div>
      </section>

      {/* Inspector Performance */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <Users size={14} />
            Inspector Flag Rate Analysis
          </h2>
          <span className={styles.sectionCount}>{inspectorStats.length} inspectors</span>
        </div>
        <div className={styles.panel}>
          {inspectorStats
            .sort((a, b) => b.comparedToAvg - a.comparedToAvg)
            .map((stats) => (
              <InspectorStatRow key={stats.inspector.id} stats={stats} />
            ))}
        </div>
        <p className={styles.disclaimer}>
          The avg line on the bar chart represents 1× the global mean. Outlier status
          triggers at ≥1.8× or ≤0.4× the average flag rate.
        </p>
      </section>
    </div>
  );
}
