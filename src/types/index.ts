// ─── Domain Enums ────────────────────────────────────────────────────────────

export type InspectionCategory = 'safety' | 'environmental' | 'equipment';

export type ChecklistItemStatus = 'pending' | 'pass' | 'fail';

export type InspectionStatus = 'in-progress' | 'complete' | 'flagged';

export type InsightSeverity = 'info' | 'warning' | 'critical';

export type InsightType =
  | 'site-failure-pattern'
  | 'inspector-outlier'
  | 'category-risk'
  | 'recent-trend';

// ─── Core Entities ────────────────────────────────────────────────────────────

export interface Site {
  id: string;
  name: string;
  location: string;
  category: InspectionCategory;
}

export interface Inspector {
  id: string;
  name: string;
  badge: string;
  region: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  description?: string;
  status: ChecklistItemStatus;
  notes: string;
  photoRequired: boolean;
  photoDataUrl: string | null;
  flaggedAt?: number;
}

export interface Inspection {
  id: string;
  siteId: string;
  inspectorId: string;
  category: InspectionCategory;
  createdAt: number;
  completedAt?: number;
  status: InspectionStatus;
  items: ChecklistItem[];
}

// ─── Intelligence / Insights ─────────────────────────────────────────────────

export interface Insight {
  id: string;
  type: InsightType;
  severity: InsightSeverity;
  title: string;
  message: string;
  relatedSiteId?: string;
  relatedInspectorId?: string;
  generatedAt: number;
  metric?: string;
}

// ─── Analytics Aggregates ─────────────────────────────────────────────────────

export interface SiteStats {
  site: Site;
  totalInspections: number;
  failRate: number;
  mostFailedCategory: string;
  lastInspectedAt?: number;
}

export interface InspectorStats {
  inspector: Inspector;
  totalInspections: number;
  avgFlagsPerInspection: number;
  comparedToAvg: number; // ratio vs global average
}

// ─── Checklist Templates ──────────────────────────────────────────────────────

export interface ChecklistTemplate {
  id: string;
  category: InspectionCategory;
  label: string;
  description?: string;
  photoRequired: boolean;
}
