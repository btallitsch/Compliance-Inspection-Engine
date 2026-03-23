import { useState, useCallback } from 'react';
import type { Inspection, ChecklistItem, ChecklistItemStatus } from '../types';
import {
  loadInspections,
  saveInspections,
  upsertInspection,
  deleteInspection,
} from '../services/storageService';
import { TEMPLATES } from '../utils/templates';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useInspections() {
  const [inspections, setInspections] = useState<Inspection[]>(() =>
    loadInspections()
  );

  const persist = useCallback((updated: Inspection[]) => {
    setInspections(updated);
    saveInspections(updated);
  }, []);

  // ── Create ────────────────────────────────────────────────────────────────

  const createInspection = useCallback(
    (siteId: string, inspectorId: string, category: Inspection['category']): Inspection => {
      const templates = TEMPLATES[category];
      const items: ChecklistItem[] = templates.map((t) => ({
        id: generateId(),
        label: t.label,
        description: t.description,
        status: 'pending' as ChecklistItemStatus,
        notes: '',
        photoRequired: t.photoRequired,
        photoDataUrl: null,
      }));

      const newInspection: Inspection = {
        id: generateId(),
        siteId,
        inspectorId,
        category,
        createdAt: Date.now(),
        status: 'in-progress',
        items,
      };

      persist(upsertInspection(inspections, newInspection));
      return newInspection;
    },
    [inspections, persist]
  );

  // ── Update item ───────────────────────────────────────────────────────────

  const updateItem = useCallback(
    (
      inspectionId: string,
      itemId: string,
      patch: Partial<Pick<ChecklistItem, 'status' | 'notes' | 'photoDataUrl'>>
    ) => {
      const inspection = inspections.find((i) => i.id === inspectionId);
      if (!inspection) return;

      const updatedItems = inspection.items.map((item) =>
        item.id === itemId ? { ...item, ...patch } : item
      );

      const updated: Inspection = { ...inspection, items: updatedItems };
      persist(upsertInspection(inspections, updated));
    },
    [inspections, persist]
  );

  // ── Complete inspection ───────────────────────────────────────────────────

  const completeInspection = useCallback(
    (inspectionId: string) => {
      const inspection = inspections.find((i) => i.id === inspectionId);
      if (!inspection) return;

      const hasFailed = inspection.items.some((i) => i.status === 'fail');
      const status = hasFailed ? 'flagged' : 'complete';

      const updated: Inspection = {
        ...inspection,
        status,
        completedAt: Date.now(),
      };
      persist(upsertInspection(inspections, updated));
    },
    [inspections, persist]
  );

  // ── Delete ────────────────────────────────────────────────────────────────

  const removeInspection = useCallback(
    (inspectionId: string) => {
      persist(deleteInspection(inspections, inspectionId));
    },
    [inspections, persist]
  );

  // ── Derived helpers ───────────────────────────────────────────────────────

  const getInspection = useCallback(
    (id: string) => inspections.find((i) => i.id === id) ?? null,
    [inspections]
  );

  return {
    inspections,
    createInspection,
    updateItem,
    completeInspection,
    removeInspection,
    getInspection,
  };
}
