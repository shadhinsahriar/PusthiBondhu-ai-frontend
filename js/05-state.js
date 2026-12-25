const DEFAULT_REPORTS = [
  {
    id: 'rep_2026_12', title: 'Comprehensive Metabolic & Iron Panel', lab: 'Apex Diagnostics Dhaka', date: '2026-12-18',
    biomarkers: [
      { name: 'Fasting Blood Glucose', value: 112, unit: 'mg/dL', range: '70–99', status: 'High', note: 'Slightly elevated; review with your clinician.' },
      { name: 'HbA1c', value: 6.1, unit: '%', range: '4.0–5.6', status: 'High', note: 'Prediabetes range; improved from 6.3% in June.' },
      { name: 'Hemoglobin', value: 11.4, unit: 'g/dL', range: '12.0–15.5', status: 'Low', note: 'Slightly below reference range.' },
      { name: 'Ferritin', value: 19, unit: 'ng/mL', range: '20–200', status: 'Low', note: 'Borderline low iron storage.' },
      { name: 'Total Cholesterol', value: 186, unit: 'mg/dL', range: '< 200', status: 'Normal', note: 'Within standard reference range.' },
      { name: 'LDL Cholesterol', value: 114, unit: 'mg/dL', range: '< 100', status: 'High', note: 'Mildly above optimal range.' },
      { name: 'HDL Cholesterol', value: 52, unit: 'mg/dL', range: '> 50', status: 'Normal', note: 'Within target range.' },
      { name: 'Vitamin D (25-OH)', value: 24, unit: 'ng/mL', range: '30–100', status: 'Low', note: 'Insufficient; discuss with physician.' },
    ]
  },
  {
    id: 'rep_2026_06', title: 'Mid-Year Follow-Up Lab Panel', lab: 'Apex Diagnostics Dhaka', date: '2026-06-10',
    biomarkers: [
      { name: 'Fasting Blood Glucose', value: 118, unit: 'mg/dL', range: '70–99', status: 'High', note: 'Elevated fasting glucose.' },
      { name: 'HbA1c', value: 6.3, unit: '%', range: '4.0–5.6', status: 'High', note: 'Prediabetes range.' },
      { name: 'Hemoglobin', value: 10.9, unit: 'g/dL', range: '12.0–15.5', status: 'Low', note: 'Below normal range.' },
      { name: 'LDL Cholesterol', value: 126, unit: 'mg/dL', range: '< 100', status: 'High', note: 'Above optimal range.' },
    ]
  },
  {
    id: 'rep_2025_12', title: 'Annual Baseline Screening', lab: 'Popular Diagnostic Centre', date: '2025-12-04',
    biomarkers: [
      { name: 'Fasting Blood Glucose', value: 121, unit: 'mg/dL', range: '70–99', status: 'High', note: 'Initial baseline.' },
      { name: 'HbA1c', value: 6.4, unit: '%', range: '4.0–5.6', status: 'High', note: 'Initial baseline.' },
      { name: 'Hemoglobin', value: 10.7, unit: 'g/dL', range: '12.0–15.5', status: 'Low', note: 'Initial baseline.' },
      { name: 'LDL Cholesterol', value: 131, unit: 'mg/dL', range: '< 100', status: 'High', note: 'Initial baseline.' },
    ]
  }
];

function createDefaultState() {
  return {
    theme: 'light',
    stage: 'login',
    authMode: 'login',
    onboardingStep: 1,
    activeView: 'overview',
    selectedDate: '2026-12-24',
    ui3d: true,
    analyticsPeriod: 'weekly',
    analyticsSector: 'all',
    profile: {
      name: 'Mr Orion',
      email: 'orion.demo@pushtibondhu.ai',
      avatarTheme: 'emerald',
      dob: '1997-04-14',
      gender: 'Female',
      heightCm: 162,
      weightKg: 64.5,
      goalWeightKg: 60.0,
      activityLevel: 'Moderate',
      conditions: ['T2D', 'Anemia', 'Hypertension'],
      customConditions: '',
      allergies: ['Shellfish'],
      intolerances: [],
      dietaryPreference: 'Halal',
      familyHistory: 'Type 2 diabetes (father)',
      medications: [
        { id: 'm1', name: 'Metformin', dosage: '500 mg', freq: 'Once daily', time: 'With dinner', notes: 'Prescribed for glucose management' },
        { id: 'm2', name: 'Ferrous Sulfate', dosage: '325 mg', freq: 'Once daily', time: 'Morning (away from tea)', notes: 'Pair with Vitamin C source' },
      ],
      goals: ['glucose', 'iron', 'protein', 'weight'],
      targets: { kcal: 1850, prot: 105, carb: 195, fat: 62, waterMl: 2500, steps: 8000, sleepH: 8.0 },
      units: { weight: 'kg', height: 'cm', water: 'mL', temp: 'C' },
    },
    lifestyle: {
      '2026-12-24': { waterMl: 1750, steps: 6420, sleepH: 7.4, sleepQuality: 84, exerciseMin: 35, weightKg: 64.5 },
      '2026-12-23': { waterMl: 2250, steps: 8910, sleepH: 7.8, sleepQuality: 89, exerciseMin: 45, weightKg: 64.6 },
      '2026-12-22': { waterMl: 2000, steps: 7150, sleepH: 6.9, sleepQuality: 76, exerciseMin: 25, weightKg: 64.7 },
    },
    logs: {
      '2026-12-24': [
        { uid: 'l1', foodId: 'M00221', meal: 'Breakfast', grams: 50 },
        { uid: 'l2', foodId: 'M00255', meal: 'Breakfast', grams: 110 },
        { uid: 'l3', foodId: 'M00174', meal: 'Breakfast', grams: 200 },
        { uid: 'l4', foodId: 'M00347', meal: 'Lunch', grams: 140 },
        { uid: 'l5', foodId: 'M00194', meal: 'Lunch', grams: 60 },
        { uid: 'l6', foodId: 'M00096', meal: 'Lunch', grams: 120 },
        { uid: 'l7', foodId: 'M00578', meal: 'Lunch', grams: 30 },
        { uid: 'l8', foodId: 'M00493', meal: 'Snacks', grams: 150 },
        { uid: 'l9', foodId: 'M00509', meal: 'Snacks', grams: 25 },
        { uid: 'l10', foodId: 'M00400', meal: 'Snacks', grams: 100 },
        { uid: 'l11', foodId: 'M00450', meal: 'Dinner', grams: 120 },
        { uid: 'l12', foodId: 'M00710', meal: 'Dinner', grams: 100 },
        { uid: 'l13', foodId: 'M00123', meal: 'Dinner', grams: 100 },
      ],
      '2026-12-23': [
        { uid: 'y1', foodId: 'M00220', meal: 'Breakfast', grams: 60 },
        { uid: 'y2', foodId: 'M00450', meal: 'Lunch', grams: 150 },
        { uid: 'y3', foodId: 'M00710', meal: 'Lunch', grams: 120 },
        { uid: 'y4', foodId: 'M00493', meal: 'Snacks', grams: 150 },
        { uid: 'y5', foodId: 'M00347', meal: 'Dinner', grams: 160 },
      ],
      '2026-12-22': [
        { uid: 'p1', foodId: 'M00213', meal: 'Breakfast', grams: 180 },
        { uid: 'p2', foodId: 'M00347', meal: 'Lunch', grams: 150 },
        { uid: 'p3', foodId: 'M00096', meal: 'Lunch', grams: 130 },
        { uid: 'p4', foodId: 'M00509', meal: 'Snacks', grams: 30 },
        { uid: 'p5', foodId: 'M00450', meal: 'Dinner', grams: 140 },
      ],
    },
    reports: DEFAULT_REPORTS,
    selectedReportId: 'rep_2026_12',
    notifications: [
      { id: 'n1', title: 'Blood Panel Ready', text: 'HbA1c 6.1% & Hemoglobin 11.4 g/dL recorded in Health Reports.', time: '2h ago', read: false },
      { id: 'n2', title: 'Hydration Reminder', text: '750 mL remaining to reach your daily water target.', time: '1h ago', read: false },
      { id: 'n3', title: 'Allergy Filter Active', text: 'Foods containing shellfish are marked Not recommended.', time: '1d ago', read: true },
    ],
    chatHistory: [
      { id: 'c0', role: 'ai', text: "Welcome! I'm using your saved health profile, medications, December 2026 lab panel, and **your demo foods**. Ask me about any food, your nutrition progress, or meal ideas.", foodIds: ['M00710', 'M00400', 'M00347'] }
    ],
    explore: { query: '', category: 'All', nutrients: [], suitFilter: 'All', photoOnly: false, sort: 'photo_first', page: 1, perPage: 24 },
    mobileMenuOpen: false, sidebarOpen: false,
  };
}

let state = createDefaultState();
function loadState() {
  try {
    const raw = localStorage.getItem(APP_CONFIG.STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      state = {
        ...def, ...parsed,
        ui3d: typeof parsed.ui3d === 'boolean' ? parsed.ui3d : true,
        profile: { ...def.profile, ...(parsed.profile || {}), units: { ...def.profile.units, ...(parsed.profile?.units || {}) }, targets: { ...def.profile.targets, ...(parsed.profile?.targets || {}) } },
        explore: { ...def.explore, ...(parsed.explore || {}) },
      };
    }
  } catch (e) {}
}
function saveState() {
  try { localStorage.setItem(APP_CONFIG.STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}
let aiThinking = false;
