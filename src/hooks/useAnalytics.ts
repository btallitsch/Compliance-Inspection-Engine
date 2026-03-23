import { useMemo } from 'react';
import type { Inspection } from '../types';
import { SITES, INSPECTORS } from '../utils/seedData';
import {
  computeSiteStats,
  computeInspectorStats,
  generateInsights,
} from '../utils/analytics';

export function useAnalytics(inspections: Inspection[]) {
  const siteStats = useMemo(
    () => computeSiteStats(SITES, inspections),
    [inspections]
  );

  const inspectorStats = useMemo(
    () => computeInspectorStats(INSPECTORS, inspections),
    [inspections]
  );

  const insights = useMemo(
    () => generateInsights(siteStats, inspectorStats),
    [siteStats, inspectorStats]
  );

  const summary = useMemo(() => {
    const completed = inspections.filter((i) => i.status !== 'in-progress');
    const flagged = inspections.filter((i) => i.status === 'flagged');
    const inProgress = inspections.filter((i) => i.status === 'in-progress');
    const allItems = inspections.flatMap((i) => i.items);
    const failedItems = allItems.filter((i) => i.status === 'fail');

    return {
      totalInspections: completed.length,
      flaggedInspections: flagged.length,
      inProgressCount: inProgress.length,
      globalFailRate:
        allItems.length > 0 ? failedItems.length / allItems.length : 0,
    };
  }, [inspections]);

  return { siteStats, inspectorStats, insights, summary };
}
