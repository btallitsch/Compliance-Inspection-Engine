import type { ChecklistTemplate, InspectionCategory } from '../types';

const safetyTemplates: ChecklistTemplate[] = [
  { id: 's1', category: 'safety', label: 'Emergency exits unobstructed', description: 'All exits must be clearly marked and accessible', photoRequired: true },
  { id: 's2', category: 'safety', label: 'Fire extinguishers charged & accessible', description: 'Check pressure gauge and wall-mount bracket', photoRequired: true },
  { id: 's3', category: 'safety', label: 'Electrical panels labeled & closed', description: 'No exposed wiring or open panel doors', photoRequired: false },
  { id: 's4', category: 'safety', label: 'PPE station stocked', description: 'Gloves, eyewear, and hard hats present at required stations', photoRequired: false },
  { id: 's5', category: 'safety', label: 'Hazardous materials properly stored', description: 'OSHA-compliant storage with correct labeling and segregation', photoRequired: true },
  { id: 's6', category: 'safety', label: 'Safety data sheets (SDS) accessible', description: 'SDS binders or digital terminal present and up-to-date', photoRequired: false },
  { id: 's7', category: 'safety', label: 'Walkways and aisles clear', description: 'Minimum 36\" clearance in all pedestrian zones', photoRequired: false },
  { id: 's8', category: 'safety', label: 'Electrical grounding verified', description: 'Ground fault circuit interrupters (GFCI) tested in wet areas', photoRequired: true },
];

const environmentalTemplates: ChecklistTemplate[] = [
  { id: 'e1', category: 'environmental', label: 'No visible leaks or spills', description: 'Inspect floors, drains, and containment areas', photoRequired: true },
  { id: 'e2', category: 'environmental', label: 'Waste disposal containers labeled', description: 'Hazardous and non-hazardous separated per EPA regs', photoRequired: false },
  { id: 'e3', category: 'environmental', label: 'Stormwater controls functioning', description: 'Berms, filters, and catch basins inspected', photoRequired: true },
  { id: 'e4', category: 'environmental', label: 'Air emissions within threshold', description: 'Visual check on exhaust and ventilation systems', photoRequired: false },
  { id: 'e5', category: 'environmental', label: 'Chemical storage inventory accurate', description: 'On-site quantities match manifest records', photoRequired: false },
  { id: 'e6', category: 'environmental', label: 'Spill response kit present & complete', description: 'Absorbents, gloves, and disposal bags available', photoRequired: true },
  { id: 'e7', category: 'environmental', label: 'Drain covers and secondary containment intact', description: 'No cracks or missing plugs in spill containment', photoRequired: false },
];

const equipmentTemplates: ChecklistTemplate[] = [
  { id: 'q1', category: 'equipment', label: 'Forklifts: pre-shift inspection logged', description: 'Operator inspection sheets signed and on file', photoRequired: false },
  { id: 'q2', category: 'equipment', label: 'Conveyor guards in place', description: 'All rotating and nip points guarded per ANSI standards', photoRequired: true },
  { id: 'q3', category: 'equipment', label: 'Pressure vessels within rated limits', description: 'PSI gauges calibrated and relief valves intact', photoRequired: false },
  { id: 'q4', category: 'equipment', label: 'Lockout/tagout (LOTO) equipment available', description: 'Locks, hasps, and tags stocked per authorized equipment list', photoRequired: false },
  { id: 'q5', category: 'equipment', label: 'Calibration records current', description: 'All measuring instruments calibrated within certification window', photoRequired: false },
  { id: 'q6', category: 'equipment', label: 'Overhead cranes load-tested', description: 'Annual load test certificates on file, hook & chain inspected', photoRequired: true },
  { id: 'q7', category: 'equipment', label: 'Electrical equipment rated for environment', description: 'Explosion-proof equipment used in classified locations', photoRequired: false },
];

export const TEMPLATES: Record<InspectionCategory, ChecklistTemplate[]> = {
  safety: safetyTemplates,
  environmental: environmentalTemplates,
  equipment: equipmentTemplates,
};
