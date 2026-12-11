export interface DeliveryOrder {
  id: string
  patientName: string
  items: string[]
  status: 'Dispatched' | 'In Transit' | 'Cold-Chain Verified' | 'Delivered'
  etaMinutes: number
  temperatureC: number
  hubName: string
  destinationName: string
  courierId: string
  progress: number
  routeIndex: number
  accent: string
}

export type MedicineCategory =
  | 'All'
  | 'Pain & Fever'
  | 'Diabetes Cold-Chain'
  | 'Cold & Allergy'
  | 'Vitamins'
  | 'Cardiac Care'
  | 'Digestive Care'

export interface MedicineItem {
  id: string
  name: string
  salt: string
  manufacturer: string
  category: Exclude<MedicineCategory, 'All'>
  dosage: string
  priceInr: number
  mrpInr: number
  inStock: boolean
  coldChain: boolean
  rxRequired: boolean
  etaMinutes: number
  description: string
  symptoms: string[]
}

export const MEDICINE_CATEGORIES: MedicineCategory[] = [
  'All',
  'Pain & Fever',
  'Diabetes Cold-Chain',
  'Cold & Allergy',
  'Vitamins',
  'Cardiac Care',
  'Digestive Care',
]

export const PHARMACY_BRAND = {
  name: 'MedPulse Pharmacy',
  tagline: '15-Minute Express Medicine Delivery',
  defaultPincode: '560038',
  defaultArea: 'Indiranagar, Bengaluru',
  supportPhone: '+91 1800-102-4488',
  supportEmail: 'care@medpulsepharmacy.in',
  licenseNo: 'DL-KA-BLR-2026-88412',
  trustStats: [
    { label: 'Express Delivery', value: '15 min' },
    { label: 'Genuine Medicines', value: '100%' },
    { label: 'Cold-Chain Range', value: '2°C–8°C' },
    { label: 'Pharmacist Desk', value: '24/7' },
  ],
}

export const HOW_IT_WORKS_STEPS = [
  {
    id: 'step-search',
    step: '01',
    title: 'Search or Upload Prescription',
    subtitle: 'Instant Catalog & Rx Scan',
    description:
      'Find OTC essentials or prescription medicines by brand, salt composition, or symptom — or upload your doctor’s Rx in seconds.',
    tags: ['Salt Search', 'Rx Photo/PDF', 'Instant Stock Check'],
    accent: '#00F0FF',
    yOffset: 1.5,
  },
  {
    id: 'step-verify',
    step: '02',
    title: 'Licensed Pharmacist Verification',
    subtitle: '2-Minute Clinical Check',
    description:
      'Every prescription order is reviewed by a registered pharmacist for dosage accuracy and safe drug interactions before packing.',
    tags: ['Registered Pharmacists', 'Interaction Check', 'HIPAA/DISHA Safe'],
    accent: '#10B981',
    yOffset: 0.75,
  },
  {
    id: 'step-coldchain',
    step: '03',
    title: 'Temperature-Controlled Packing',
    subtitle: '2°C–8°C Cryo-Seal Pods',
    description:
      'Insulin, biologics, and sensitive formulations are sealed in IoT-monitored thermal pods from our nearest dark-store micro-hub.',
    tags: ['Thermal Sensors', 'Tamper-Evident Seal', 'Batch Verified'],
    accent: '#6366F1',
    yOffset: 0,
  },
  {
    id: 'step-dispatch',
    step: '04',
    title: 'Live 3D Doorstep Delivery',
    subtitle: '15–20 Min Express Dispatch',
    description:
      'Follow your rider or express drone corridor live on our 3D map with real-time ETA and temperature updates until delivery.',
    tags: ['Live GPS Map', 'UPI / COD', 'Contactless Drop'],
    accent: '#F59E0B',
    yOffset: -0.75,
  },
]

export const INITIAL_ORDERS: DeliveryOrder[] = [
  {
    id: '#MED-2049',
    patientName: 'Rohan Verma',
    items: ['Insulin Glargine 100 IU/mL Pen', 'Accu-Chek Active Strips (50ct)'],
    status: 'In Transit',
    etaMinutes: 11,
    temperatureC: 4.2,
    hubName: 'Indiranagar Bio-Hub #04',
    destinationName: 'Koramangala 4th Block',
    courierId: 'DRN-A7',
    progress: 0.62,
    routeIndex: 0,
    accent: '#00F0FF',
  },
  {
    id: '#MED-8812',
    patientName: 'Ananya Nair',
    items: ['Azithral 500mg Tablet', 'Dolo 650mg Tablet'],
    status: 'Cold-Chain Verified',
    etaMinutes: 16,
    temperatureC: 19.4,
    hubName: 'HSR MedVault #02',
    destinationName: 'Bellandur Sector 2',
    courierId: 'EV-POD-12',
    progress: 0.34,
    routeIndex: 1,
    accent: '#10B981',
  },
  {
    id: '#MED-5104',
    patientName: 'Vikram Patel',
    items: ['Electral ORS Powder', 'Pan-D Capsule'],
    status: 'Delivered',
    etaMinutes: 0,
    temperatureC: 21.0,
    hubName: 'MG Road Rapid Hub #01',
    destinationName: 'Ulsoor Lake View',
    courierId: 'DRN-C3',
    progress: 1.0,
    routeIndex: 2,
    accent: '#6366F1',
  },
]

export const MEDICINE_CATALOG: MedicineItem[] = [
  {
    id: 'med-1',
    name: 'Dolo 650mg Tablet',
    salt: 'Paracetamol (650mg)',
    manufacturer: 'Micro Labs Ltd',
    category: 'Pain & Fever',
    dosage: 'Strip of 15 Tablets',
    priceInr: 30,
    mrpInr: 35,
    inStock: true,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 12,
    description: 'Trusted fast-acting relief for fever, headache, body ache, and post-vaccine discomfort.',
    symptoms: ['fever', 'headache', 'body pain', 'pain'],
  },
  {
    id: 'med-2',
    name: 'Lantus SoloStar 100 IU/mL Pen',
    salt: 'Insulin Glargine (100 IU/mL)',
    manufacturer: 'Sanofi Healthcare',
    category: 'Diabetes Cold-Chain',
    dosage: '3mL Pre-filled Pen',
    priceInr: 640,
    mrpInr: 720,
    inStock: true,
    coldChain: true,
    rxRequired: true,
    etaMinutes: 15,
    description: 'Long-acting basal insulin delivered in 2°C–8°C IoT thermal cryo-pods.',
    symptoms: ['diabetes', 'sugar', 'insulin', 'glucose'],
  },
  {
    id: 'med-3',
    name: 'Cetzine 10mg Tablet',
    salt: 'Cetirizine (10mg)',
    manufacturer: 'Dr. Reddy’s Labs',
    category: 'Cold & Allergy',
    dosage: 'Strip of 10 Tablets',
    priceInr: 22,
    mrpInr: 26,
    inStock: true,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 12,
    description: 'Effective relief from sneezing, runny nose, itchy eyes, and seasonal allergies.',
    symptoms: ['allergy', 'cold', 'sneezing', 'runny nose'],
  },
  {
    id: 'med-4',
    name: 'Pan-D Capsule PR',
    salt: 'Pantoprazole (40mg) + Domperidone (30mg)',
    manufacturer: 'Alkem Laboratories',
    category: 'Digestive Care',
    dosage: 'Strip of 15 Capsules',
    priceInr: 178,
    mrpInr: 210,
    inStock: true,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 14,
    description: 'Targeted acidity, GERD, heartburn, and nausea management.',
    symptoms: ['acidity', 'gas', 'stomach', 'heartburn', 'nausea'],
  },
  {
    id: 'med-5',
    name: 'Shelcal 500mg + Vitamin D3',
    salt: 'Elemental Calcium (500mg) + Cholecalciferol (250 IU)',
    manufacturer: 'Torrent Pharma',
    category: 'Vitamins',
    dosage: 'Strip of 15 Tablets',
    priceInr: 128,
    mrpInr: 148,
    inStock: true,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 14,
    description: 'Daily bone strength, joint density, and Vitamin D3 absorption support.',
    symptoms: ['calcium', 'bone', 'vitamin', 'fatigue'],
  },
  {
    id: 'med-6',
    name: 'Atorva 10mg Tablet',
    salt: 'Atorvastatin (10mg)',
    manufacturer: 'Zydus Cadila',
    category: 'Cardiac Care',
    dosage: 'Strip of 15 Tablets',
    priceInr: 92,
    mrpInr: 110,
    inStock: true,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 16,
    description: 'Cholesterol and lipid-profile management prescribed for cardiovascular protection.',
    symptoms: ['cholesterol', 'heart', 'cardiac', 'bp'],
  },
  {
    id: 'med-7',
    name: 'Benadryl DR Dry Cough Syrup',
    salt: 'Dextromethorphan Hydrobromide',
    manufacturer: 'Johnson & Johnson',
    category: 'Cold & Allergy',
    dosage: '100ml Bottle',
    priceInr: 132,
    mrpInr: 150,
    inStock: true,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 13,
    description: 'Soothing non-drowsy dry cough suppressant for throat irritation.',
    symptoms: ['cough', 'throat', 'cold', 'dry cough'],
  },
  {
    id: 'med-8',
    name: 'Glycomet-GP 1 Tablet PR',
    salt: 'Glimepiride (1mg) + Metformin (500mg)',
    manufacturer: 'USV Ltd',
    category: 'Diabetes Cold-Chain',
    dosage: 'Strip of 15 Tablets',
    priceInr: 142,
    mrpInr: 165,
    inStock: true,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 15,
    description: 'Dual-action oral glycemic control for Type 2 diabetes management.',
    symptoms: ['diabetes', 'sugar', 'metformin'],
  },
  {
    id: 'med-9',
    name: 'Combiflam Tablet',
    salt: 'Ibuprofen (400mg) + Paracetamol (325mg)',
    manufacturer: 'Sanofi India',
    category: 'Pain & Fever',
    dosage: 'Strip of 20 Tablets',
    priceInr: 44,
    mrpInr: 52,
    inStock: true,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 12,
    description: 'Dual analgesic for muscle pain, dental pain, joint stiffness, and fever.',
    symptoms: ['pain', 'toothache', 'muscle', 'fever', 'swelling'],
  },
  {
    id: 'med-10',
    name: 'Neurobion Forte Tablet',
    salt: 'Vitamin B Complex + B12',
    manufacturer: 'Procter & Gamble',
    category: 'Vitamins',
    dosage: 'Strip of 30 Tablets',
    priceInr: 41,
    mrpInr: 48,
    inStock: true,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 13,
    description: 'Supports nerve health, energy metabolism, and reduces tingling or numbness.',
    symptoms: ['vitamin', 'b12', 'weakness', 'nerve', 'energy'],
  },
  {
    id: 'med-11',
    name: 'Telma 40mg Tablet',
    salt: 'Telmisartan (40mg)',
    manufacturer: 'Glenmark Pharma',
    category: 'Cardiac Care',
    dosage: 'Strip of 15 Tablets',
    priceInr: 189,
    mrpInr: 225,
    inStock: true,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 16,
    description: 'Once-daily blood pressure regulation medicine verified by licensed pharmacists.',
    symptoms: ['bp', 'hypertension', 'blood pressure', 'heart'],
  },
  {
    id: 'med-12',
    name: 'Electral ORS Hydration Sachet',
    salt: 'WHO Formula Oral Rehydration Salts',
    manufacturer: 'FDC Ltd',
    category: 'Digestive Care',
    dosage: '21.8g Sachet (Pack of 2)',
    priceInr: 42,
    mrpInr: 46,
    inStock: true,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 11,
    description: 'Instant electrolyte restoration for dehydration, heat fatigue, and recovery.',
    symptoms: ['dehydration', 'weakness', 'stomach', 'ors', 'diarrhea'],
  },
]
