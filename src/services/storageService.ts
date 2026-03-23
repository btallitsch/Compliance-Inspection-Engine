import type { Inspection } from '../types';
import { SEED_INSPECTIONS } from '../utils/seedData';

const STORAGE_KEY = 'compliance_engine_inspections';

export function loadInspections(): Inspection[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // First run — seed with historical data
      saveInspections(SEED_INSPECTIONS);
      return SEED_INSPECTIONS;
    }
    return JSON.parse(raw) as Inspection[];
  } catch {
    return SEED_INSPECTIONS;
  }
}

export function saveInspections(inspections: Inspection[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(inspections));
}

export function upsertInspection(
  inspections: Inspection[],
  updated: Inspection
): Inspection[] {
  const idx = inspections.findIndex((i) => i.id === updated.id);
  if (idx === -1) {
    return [...inspections, updated];
  }
  const copy = [...inspections];
  copy[idx] = updated;
  return copy;
}

export function deleteInspection(
  inspections: Inspection[],
  id: string
): Inspection[] {
  return inspections.filter((i) => i.id !== id);
}
