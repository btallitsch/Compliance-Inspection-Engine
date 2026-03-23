import type {
  Inspection,
  Inspector,
  Site,
  SiteStats,
  InspectorStats,
  Insight,
} from '../types';

// ─── Site Analytics ───────────────────────────────────────────────────────────

export function computeSiteStats(
  sites: Site[],
  inspections: Inspection[]
): SiteStats[] {
  return sites.map((site) => {
    const siteInspections = inspections.filter(
      (i) => i.siteId === site.id && i.status !== 'in-progress'
    );

    if (siteInspections.length === 0) {
      return {
        site,
        totalInspections: 0,
        failRate: 0,
        mostFailedCategory: '—',
      };
    }

    let totalItems = 0;
    let failedItems = 0;
    const categoryCounts: Record<string, number> = {};

    for (const insp of siteInspections) {
      for (const item of insp.items) {
        totalItems++;
        if (item.status === 'fail') {
          failedItems++;
          const cat = item.label.split(' ')[0];
          categoryCounts[cat] = (categoryCounts[cat] ?? 0) + 1;
        }
      }
    }

    const mostFailed = Object.entries(categoryCounts).sort(
      ([, a], [, b]) => b - a
    )[0];

    const lastInspection = siteInspections.sort(
      (a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0)
    )[0];

    return {
      site,
      totalInspections: siteInspections.length,
      failRate: totalItems > 0 ? failedItems / totalItems : 0,
      mostFailedCategory: mostFailed ? mostFailed[0] : '—',
      lastInspectedAt: lastInspection.completedAt,
    };
  });
}

// ─── Inspector Analytics ──────────────────────────────────────────────────────

export function computeInspectorStats(
  inspectors: Inspector[],
  inspections: Inspection[]
): InspectorStats[] {
  const completedInspections = inspections.filter(
    (i) => i.status !== 'in-progress'
  );

  // Global average flags per inspection
  let globalTotalFlags = 0;
  let globalTotalInspections = 0;

  for (const insp of completedInspections) {
    const flags = insp.items.filter((item) => item.status === 'fail').length;
    globalTotalFlags += flags;
    globalTotalInspections++;
  }

  const globalAvg =
    globalTotalInspections > 0
      ? globalTotalFlags / globalTotalInspections
      : 0;

  return inspectors.map((inspector) => {
    const inspectorInspections = completedInspections.filter(
      (i) => i.inspectorId === inspector.id
    );

    if (inspectorInspections.length === 0) {
      return {
        inspector,
        totalInspections: 0,
        avgFlagsPerInspection: 0,
        comparedToAvg: 1,
      };
    }

    const totalFlags = inspectorInspections.reduce(
      (sum, insp) =>
        sum + insp.items.filter((item) => item.status === 'fail').length,
      0
    );

    const avg = totalFlags / inspectorInspections.length;
    const ratio = globalAvg > 0 ? avg / globalAvg : 1;

    return {
      inspector,
      totalInspections: inspectorInspections.length,
      avgFlagsPerInspection: avg,
      comparedToAvg: ratio,
    };
  });
}

// ─── Insight Generation ───────────────────────────────────────────────────────

export function generateInsights(
  siteStats: SiteStats[],
  inspectorStats: InspectorStats[]
): Insight[] {
  const insights: Insight[] = [];
  const now = Date.now();
  let idCounter = 0;
  const nextId = () => `insight-${++idCounter}`;

  // Site failure patterns
  for (const stats of siteStats) {
    if (stats.totalInspections < 2) continue;

    if (stats.failRate >= 0.5) {
      insights.push({
        id: nextId(),
        type: 'site-failure-pattern',
        severity: 'critical',
        title: 'Critical Failure Pattern',
        message: `${stats.site.name} has failed ${Math.round(stats.failRate * 100)}% of checklist items across ${stats.totalInspections} inspections. Immediate remediation review required.`,
        relatedSiteId: stats.site.id,
        generatedAt: now,
        metric: `${Math.round(stats.failRate * 100)}% fail rate`,
      });
    } else if (stats.failRate >= 0.3) {
      insights.push({
        id: nextId(),
        type: 'site-failure-pattern',
        severity: 'warning',
        title: 'Elevated Failure Rate',
        message: `${stats.site.name} consistently fails environmental compliance checks. Trending above 30% failure rate over the last ${stats.totalInspections} inspections.`,
        relatedSiteId: stats.site.id,
        generatedAt: now,
        metric: `${Math.round(stats.failRate * 100)}% fail rate`,
      });
    }
  }

  // Inspector outliers
  for (const stats of inspectorStats) {
    if (stats.totalInspections < 2) continue;

    if (stats.comparedToAvg >= 1.8) {
      insights.push({
        id: nextId(),
        type: 'inspector-outlier',
        severity: 'warning',
        title: 'Inspector Flagging Outlier',
        message: `${stats.inspector.name} flags ${stats.comparedToAvg.toFixed(1)}× more issues per inspection than the team average. This may reflect stricter standards, higher-risk site assignments, or a calibration gap.`,
        relatedInspectorId: stats.inspector.id,
        generatedAt: now,
        metric: `${stats.comparedToAvg.toFixed(1)}× avg`,
      });
    } else if (stats.comparedToAvg <= 0.4 && stats.totalInspections >= 3) {
      insights.push({
        id: nextId(),
        type: 'inspector-outlier',
        severity: 'info',
        title: 'Below-Average Flag Rate',
        message: `${stats.inspector.name} flags ${Math.round(stats.comparedToAvg * 100)}% as many issues as peers. Consider shadowing assignments to validate thoroughness.`,
        relatedInspectorId: stats.inspector.id,
        generatedAt: now,
        metric: `${Math.round(stats.comparedToAvg * 100)}% of avg`,
      });
    }
  }

  // Category risk for sites with recurring electrical issues
  const electricalFailSites = siteStats.filter(
    (s) =>
      s.mostFailedCategory.toLowerCase().startsWith('electrical') ||
      s.mostFailedCategory.toLowerCase().startsWith('lockout')
  );

  for (const stats of electricalFailSites) {
    insights.push({
      id: nextId(),
      type: 'category-risk',
      severity: 'warning',
      title: 'Electrical Compliance Risk',
      message: `${stats.site.name} has a recurring pattern of electrical-related failures. This category requires targeted corrective action.`,
      relatedSiteId: stats.site.id,
      generatedAt: now,
      metric: 'Electrical category',
    });
  }

  return insights;
}

// ─── Formatting Helpers ───────────────────────────────────────────────────────

export function formatDate(timestamp: number): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(timestamp));
}

export function formatRelativeDate(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months > 1 ? 's' : ''} ago`;
}

export function categoryLabel(cat: string): string {
  return cat.charAt(0).toUpperCase() + cat.slice(1);
}
