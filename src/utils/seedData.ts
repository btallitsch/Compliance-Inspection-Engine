import type {
  Site,
  Inspector,
  Inspection,
  InspectionCategory,
  ChecklistItemStatus,
} from '../types';

export const SITES: Site[] = [
  { id: 'site-1', name: 'Meridian Fabrication Facility', location: 'Detroit, MI', category: 'equipment' },
  { id: 'site-2', name: 'Hargrove Chemical Plant', location: 'Baton Rouge, LA', category: 'environmental' },
  { id: 'site-3', name: 'Northgate Logistics Hub', location: 'Columbus, OH', category: 'safety' },
  { id: 'site-4', name: 'Crestline Power Station', location: 'Phoenix, AZ', category: 'equipment' },
  { id: 'site-5', name: 'Riverdale Processing Center', location: 'Memphis, TN', category: 'environmental' },
];

export const INSPECTORS: Inspector[] = [
  { id: 'insp-1', name: 'Marcus Reeve', badge: 'INS-0041', region: 'Midwest' },
  { id: 'insp-2', name: 'Diane Cho', badge: 'INS-0078', region: 'South' },
  { id: 'insp-3', name: 'Torres, Rafael', badge: 'INS-0112', region: 'Southwest' },
  { id: 'insp-4', name: 'Yolanda Birch', badge: 'INS-0057', region: 'Southeast' },
];

// Generates deterministic past inspections for analytics seeding
function seedItem(
  id: string,
  label: string,
  status: ChecklistItemStatus,
  notes: string,
  photoRequired: boolean
) {
  return {
    id,
    label,
    status,
    notes,
    photoRequired,
    photoDataUrl: null as null,
    description: '',
  };
}

const now = Date.now();
const day = 86400000;

export const SEED_INSPECTIONS: Inspection[] = [
  // Site 1 - Meridian: equipment issues with electrical
  {
    id: 'hist-1',
    siteId: 'site-1',
    inspectorId: 'insp-1',
    category: 'equipment' as InspectionCategory,
    createdAt: now - 60 * day,
    completedAt: now - 60 * day + 3600000,
    status: 'flagged',
    items: [
      seedItem('h1-1', 'Forklifts: pre-shift inspection logged', 'pass', '', false),
      seedItem('h1-2', 'Conveyor guards in place', 'fail', 'Guard missing on line 3', true),
      seedItem('h1-3', 'Pressure vessels within rated limits', 'pass', '', false),
      seedItem('h1-4', 'Electrical equipment rated for environment', 'fail', 'Non-rated equipment in Zone 2', false),
    ],
  },
  {
    id: 'hist-2',
    siteId: 'site-1',
    inspectorId: 'insp-3',
    category: 'equipment' as InspectionCategory,
    createdAt: now - 30 * day,
    completedAt: now - 30 * day + 3600000,
    status: 'flagged',
    items: [
      seedItem('h2-1', 'Forklifts: pre-shift inspection logged', 'pass', '', false),
      seedItem('h2-2', 'Conveyor guards in place', 'pass', '', true),
      seedItem('h2-3', 'Electrical equipment rated for environment', 'fail', 'Same Zone 2 issue unresolved', false),
      seedItem('h2-4', 'Lockout/tagout (LOTO) equipment available', 'fail', 'Missing tags on pump motor', false),
    ],
  },
  // Site 2 - Hargrove: environmental frequent fails
  {
    id: 'hist-3',
    siteId: 'site-2',
    inspectorId: 'insp-2',
    category: 'environmental' as InspectionCategory,
    createdAt: now - 45 * day,
    completedAt: now - 45 * day + 3600000,
    status: 'flagged',
    items: [
      seedItem('h3-1', 'No visible leaks or spills', 'fail', 'Oil sheen on floor near tank B', true),
      seedItem('h3-2', 'Waste disposal containers labeled', 'fail', 'Unlabeled drums in storage bay', false),
      seedItem('h3-3', 'Stormwater controls functioning', 'pass', '', true),
    ],
  },
  {
    id: 'hist-4',
    siteId: 'site-2',
    inspectorId: 'insp-2',
    category: 'environmental' as InspectionCategory,
    createdAt: now - 15 * day,
    completedAt: now - 15 * day + 3600000,
    status: 'flagged',
    items: [
      seedItem('h4-1', 'No visible leaks or spills', 'fail', 'Recurring sheen near tank B', true),
      seedItem('h4-2', 'Chemical storage inventory accurate', 'fail', 'Manifest discrepancy of 12 gal', false),
      seedItem('h4-3', 'Spill response kit present & complete', 'pass', '', true),
    ],
  },
  // Site 3 - Northgate: mostly clean
  {
    id: 'hist-5',
    siteId: 'site-3',
    inspectorId: 'insp-1',
    category: 'safety' as InspectionCategory,
    createdAt: now - 20 * day,
    completedAt: now - 20 * day + 3600000,
    status: 'complete',
    items: [
      seedItem('h5-1', 'Emergency exits unobstructed', 'pass', '', true),
      seedItem('h5-2', 'Fire extinguishers charged & accessible', 'pass', '', true),
      seedItem('h5-3', 'PPE station stocked', 'pass', '', false),
    ],
  },
  // Inspector 2 (Diane Cho) - high flag rate
  {
    id: 'hist-6',
    siteId: 'site-4',
    inspectorId: 'insp-2',
    category: 'equipment' as InspectionCategory,
    createdAt: now - 50 * day,
    completedAt: now - 50 * day + 3600000,
    status: 'flagged',
    items: [
      seedItem('h6-1', 'Overhead cranes load-tested', 'fail', 'Cert expired 3 months ago', true),
      seedItem('h6-2', 'Calibration records current', 'fail', 'Multiple gauges out of window', false),
      seedItem('h6-3', 'Forklifts: pre-shift inspection logged', 'fail', 'No logs for past 2 weeks', false),
      seedItem('h6-4', 'Pressure vessels within rated limits', 'pass', '', false),
    ],
  },
  {
    id: 'hist-7',
    siteId: 'site-5',
    inspectorId: 'insp-2',
    category: 'environmental' as InspectionCategory,
    createdAt: now - 10 * day,
    completedAt: now - 10 * day + 3600000,
    status: 'flagged',
    items: [
      seedItem('h7-1', 'Drain covers and secondary containment intact', 'fail', 'Cracked containment wall berm', false),
      seedItem('h7-2', 'Air emissions within threshold', 'fail', 'Visible opacity from Stack 2', false),
      seedItem('h7-3', 'Stormwater controls functioning', 'fail', 'Clogged catch basin filter', true),
      seedItem('h7-4', 'Waste disposal containers labeled', 'pass', '', false),
    ],
  },
];
