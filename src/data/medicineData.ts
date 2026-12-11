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

export type DosageForm =
  | 'tablet'
  | 'capsule'
  | 'syrup'
  | 'pen'
  | 'inhaler'
  | 'cream'
  | 'drops'
  | 'sachet'

export type MedicineCategory =
  | 'All'
  | 'Pain & Fever'
  | 'Diabetes Cold-Chain'
  | 'Cold & Allergy'
  | 'Vitamins & Wellness'
  | 'Cardiac & BP'
  | 'Digestive Care'
  | 'Antibiotics'
  | 'Respiratory & Skin'

export interface MedicineItem {
  id: string
  name: string
  salt: string
  manufacturer: string
  category: Exclude<MedicineCategory, 'All'>
  dosageForm: DosageForm
  dosage: string
  priceInr: number
  mrpInr: number
  inStock: boolean
  coldChain: boolean
  rxRequired: boolean
  etaMinutes: number
  description: string
  symptoms: string[]
  accent: string
  searchIndex: string
}

export const MEDICINE_CATEGORIES: MedicineCategory[] = [
  'All',
  'Pain & Fever',
  'Diabetes Cold-Chain',
  'Cold & Allergy',
  'Digestive Care',
  'Vitamins & Wellness',
  'Cardiac & BP',
  'Antibiotics',
  'Respiratory & Skin',
]

export const PHARMACY_BRAND = {
  name: 'MedPulse India',
  tagline: 'Pan-India Express Medicine Delivery',
  defaultPincode: '110001',
  defaultArea: 'New Delhi • Pan-India Network',
  supportPhone: '+91 1800-102-4488',
  supportEmail: 'care@medpulseindia.in',
  licenseNo: 'CDSCO & State Drug Licensed • All-India Network',
  trustStats: [
    { label: 'Pan-India Pincodes', value: '19,000+' },
    { label: 'Medicines Stocked', value: '1,000+' },
    { label: 'Metro Express ETA', value: '15 min' },
    { label: 'Pharmacist Desk', value: '24/7' },
  ],
}

export const HOW_IT_WORKS_STEPS = [
  {
    id: 'step-search',
    step: '01',
    title: 'Search 1,000+ Medicines or Upload Rx',
    subtitle: 'Instant Catalog & Rx Scan',
    description:
      'Search across 1,000 genuine medicines by brand name, salt composition, or symptom — or upload your doctor’s Rx in seconds.',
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
    tags: ['Registered Pharmacists', 'Interaction Check', 'DISHA Compliant'],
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
    items: ['Lantus SoloStar 100 IU/mL Pen', 'Accu-Chek Active Strips (50ct)'],
    status: 'In Transit',
    etaMinutes: 11,
    temperatureC: 4.2,
    hubName: 'New Delhi Bio-Hub #04',
    destinationName: 'South Ex Part 2, New Delhi',
    courierId: 'DRN-DEL-07',
    progress: 0.62,
    routeIndex: 0,
    accent: '#00F0FF',
  },
  {
    id: '#MED-8812',
    patientName: 'Ananya Deshmukh',
    items: ['Azithral 500mg Tablet', 'Dolo 650mg Tablet'],
    status: 'Cold-Chain Verified',
    etaMinutes: 16,
    temperatureC: 19.4,
    hubName: 'Mumbai Bandra Vault #02',
    destinationName: 'Andheri West, Mumbai',
    courierId: 'EV-BOM-12',
    progress: 0.34,
    routeIndex: 1,
    accent: '#10B981',
  },
  {
    id: '#MED-5104',
    patientName: 'Sagnik Chatterjee',
    items: ['Electral ORS Sachet', 'Pan-D Capsule PR'],
    status: 'Delivered',
    etaMinutes: 0,
    temperatureC: 21.0,
    hubName: 'Kolkata Park St Hub #01',
    destinationName: 'Salt Lake Sector V, Kolkata',
    courierId: 'DRN-CCU-03',
    progress: 1.0,
    routeIndex: 2,
    accent: '#6366F1',
  },
  {
    id: '#MED-3390',
    patientName: 'Karthik Rao',
    items: ['Asthalin 100mcg Inhaler', 'Montair LC Tablet'],
    status: 'In Transit',
    etaMinutes: 14,
    temperatureC: 18.8,
    hubName: 'Bengaluru Indiranagar #03',
    destinationName: 'Koramangala 4th Block, Bengaluru',
    courierId: 'EV-BLR-09',
    progress: 0.48,
    routeIndex: 0,
    accent: '#00F0FF',
  },
]

const CATEGORY_ACCENT: Record<Exclude<MedicineCategory, 'All'>, string> = {
  'Pain & Fever': '#00F0FF',
  'Diabetes Cold-Chain': '#10B981',
  'Cold & Allergy': '#38BDF8',
  'Digestive Care': '#F59E0B',
  'Vitamins & Wellness': '#A855F7',
  'Cardiac & BP': '#F43F5E',
  Antibiotics: '#6366F1',
  'Respiratory & Skin': '#14B8A6',
}

type RawMed = Omit<MedicineItem, 'id' | 'accent' | 'searchIndex' | 'inStock'>

const CURATED_MEDICINES: RawMed[] = [
  {
    name: 'Dolo 650mg Tablet',
    salt: 'Paracetamol (650mg)',
    manufacturer: 'Micro Labs Ltd',
    category: 'Pain & Fever',
    dosageForm: 'tablet',
    dosage: 'Strip of 15 Tablets',
    priceInr: 30,
    mrpInr: 35,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 12,
    description: 'Fast-acting relief for fever, headache, body ache, and post-vaccine discomfort.',
    symptoms: ['fever', 'headache', 'body pain', 'pain'],
  },
  {
    name: 'Lantus SoloStar 100 IU/mL Pen',
    salt: 'Insulin Glargine (100 IU/mL)',
    manufacturer: 'Sanofi Healthcare',
    category: 'Diabetes Cold-Chain',
    dosageForm: 'pen',
    dosage: '3mL Pre-filled Pen',
    priceInr: 640,
    mrpInr: 720,
    coldChain: true,
    rxRequired: true,
    etaMinutes: 15,
    description: 'Long-acting basal insulin delivered in 2°C–8°C IoT thermal cryo-pods.',
    symptoms: ['diabetes', 'sugar', 'insulin', 'glucose'],
  },
  {
    name: 'Crocin Advance 500mg Tablet',
    salt: 'Paracetamol Optizorb (500mg)',
    manufacturer: 'Haleon / GSK',
    category: 'Pain & Fever',
    dosageForm: 'tablet',
    dosage: 'Strip of 20 Tablets',
    priceInr: 21,
    mrpInr: 25,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 11,
    description: 'Rapid-release Optizorb formulation for mild fever and migraine pain.',
    symptoms: ['fever', 'migraine', 'pain', 'headache'],
  },
  {
    name: 'Combiflam Tablet',
    salt: 'Ibuprofen (400mg) + Paracetamol (325mg)',
    manufacturer: 'Sanofi India',
    category: 'Pain & Fever',
    dosageForm: 'tablet',
    dosage: 'Strip of 20 Tablets',
    priceInr: 44,
    mrpInr: 52,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 12,
    description: 'Dual analgesic for muscle pain, dental pain, joint stiffness, and fever.',
    symptoms: ['pain', 'toothache', 'muscle', 'fever', 'swelling'],
  },
  {
    name: 'Cetzine 10mg Tablet',
    salt: 'Cetirizine Hydrochloride (10mg)',
    manufacturer: 'Dr. Reddy’s Labs',
    category: 'Cold & Allergy',
    dosageForm: 'tablet',
    dosage: 'Strip of 10 Tablets',
    priceInr: 22,
    mrpInr: 26,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 12,
    description: 'Relief from sneezing, runny nose, itchy eyes, and skin allergies.',
    symptoms: ['allergy', 'cold', 'sneezing', 'runny nose'],
  },
  {
    name: 'Montair LC Tablet',
    salt: 'Montelukast (10mg) + Levocetirizine (5mg)',
    manufacturer: 'Cipla Ltd',
    category: 'Cold & Allergy',
    dosageForm: 'tablet',
    dosage: 'Strip of 15 Tablets',
    priceInr: 224,
    mrpInr: 268,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 14,
    description: 'Dual action control for allergic rhinitis, nasal congestion, and seasonal asthma.',
    symptoms: ['allergy', 'rhinitis', 'sneezing', 'cold', 'breathing'],
  },
  {
    name: 'Benadryl DR Dry Cough Syrup',
    salt: 'Dextromethorphan Hydrobromide',
    manufacturer: 'Johnson & Johnson',
    category: 'Cold & Allergy',
    dosageForm: 'syrup',
    dosage: '100ml Bottle',
    priceInr: 132,
    mrpInr: 150,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 13,
    description: 'Non-drowsy dry cough suppressant for throat irritation.',
    symptoms: ['cough', 'throat', 'cold', 'dry cough'],
  },
  {
    name: 'Ascoril D Plus Syrup',
    salt: 'Phenylephrine + Chlorpheniramine + Dextromethorphan',
    manufacturer: 'Glenmark Pharma',
    category: 'Cold & Allergy',
    dosageForm: 'syrup',
    dosage: '100ml Bottle',
    priceInr: 129,
    mrpInr: 148,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 13,
    description: 'Comprehensive relief for dry cough, blocked nose, and throat tickle.',
    symptoms: ['cough', 'blocked nose', 'cold'],
  },
  {
    name: 'Pan-D Capsule PR',
    salt: 'Pantoprazole (40mg) + Domperidone (30mg)',
    manufacturer: 'Alkem Laboratories',
    category: 'Digestive Care',
    dosageForm: 'capsule',
    dosage: 'Strip of 15 Capsules',
    priceInr: 178,
    mrpInr: 210,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 14,
    description: 'Targeted acidity, GERD, heartburn, and nausea management.',
    symptoms: ['acidity', 'gas', 'stomach', 'heartburn', 'nausea'],
  },
  {
    name: 'Omez 20mg Capsule',
    salt: 'Omeprazole (20mg)',
    manufacturer: 'Dr. Reddy’s Labs',
    category: 'Digestive Care',
    dosageForm: 'capsule',
    dosage: 'Strip of 20 Capsules',
    priceInr: 56,
    mrpInr: 68,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 12,
    description: 'Proton pump inhibitor for morning acid reflux and gastric relief.',
    symptoms: ['acidity', 'ulcer', 'heartburn', 'gas'],
  },
  {
    name: 'Digene Acidity & Gas Gel Mint',
    salt: 'Magnesium Hydroxide + Simethicone',
    manufacturer: 'Abbott Healthcare',
    category: 'Digestive Care',
    dosageForm: 'syrup',
    dosage: '200ml Bottle',
    priceInr: 145,
    mrpInr: 168,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 12,
    description: 'Cooling mint antacid suspension for instant bloating and heartburn relief.',
    symptoms: ['acidity', 'gas', 'bloating', 'indigestion'],
  },
  {
    name: 'Electral ORS Hydration Sachet',
    salt: 'WHO Formula Oral Rehydration Salts',
    manufacturer: 'FDC Ltd',
    category: 'Digestive Care',
    dosageForm: 'sachet',
    dosage: '21.8g Sachet (Pack of 2)',
    priceInr: 42,
    mrpInr: 46,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 11,
    description: 'Instant electrolyte restoration for dehydration, heat fatigue, and recovery.',
    symptoms: ['dehydration', 'weakness', 'stomach', 'ors', 'diarrhea'],
  },
  {
    name: 'Shelcal 500mg + Vitamin D3',
    salt: 'Elemental Calcium (500mg) + Vitamin D3 (250 IU)',
    manufacturer: 'Torrent Pharma',
    category: 'Vitamins & Wellness',
    dosageForm: 'tablet',
    dosage: 'Strip of 15 Tablets',
    priceInr: 128,
    mrpInr: 148,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 14,
    description: 'Daily bone strength, joint density, and Vitamin D3 absorption support.',
    symptoms: ['calcium', 'bone', 'vitamin', 'fatigue'],
  },
  {
    name: 'Neurobion Forte Tablet',
    salt: 'Vitamin B Complex + Vitamin B12',
    manufacturer: 'Procter & Gamble',
    category: 'Vitamins & Wellness',
    dosageForm: 'tablet',
    dosage: 'Strip of 30 Tablets',
    priceInr: 41,
    mrpInr: 48,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 13,
    description: 'Supports nerve health, energy metabolism, and reduces tingling or numbness.',
    symptoms: ['vitamin', 'b12', 'weakness', 'nerve', 'energy'],
  },
  {
    name: 'Becosules Z Capsule',
    salt: 'B-Complex + Vitamin C + Zinc',
    manufacturer: 'Pfizer Ltd',
    category: 'Vitamins & Wellness',
    dosageForm: 'capsule',
    dosage: 'Strip of 20 Capsules',
    priceInr: 49,
    mrpInr: 56,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 12,
    description: 'Daily immunity, mouth ulcer recovery, and tissue repair supplement.',
    symptoms: ['vitamin', 'immunity', 'mouth ulcer', 'zinc'],
  },
  {
    name: 'Atorva 10mg Tablet',
    salt: 'Atorvastatin (10mg)',
    manufacturer: 'Zydus Cadila',
    category: 'Cardiac & BP',
    dosageForm: 'tablet',
    dosage: 'Strip of 15 Tablets',
    priceInr: 92,
    mrpInr: 110,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 16,
    description: 'Cholesterol and lipid-profile management for cardiovascular protection.',
    symptoms: ['cholesterol', 'heart', 'cardiac', 'bp'],
  },
  {
    name: 'Telma 40mg Tablet',
    salt: 'Telmisartan (40mg)',
    manufacturer: 'Glenmark Pharma',
    category: 'Cardiac & BP',
    dosageForm: 'tablet',
    dosage: 'Strip of 15 Tablets',
    priceInr: 189,
    mrpInr: 225,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 16,
    description: 'Once-daily blood pressure regulation medicine verified by licensed pharmacists.',
    symptoms: ['bp', 'hypertension', 'blood pressure', 'heart'],
  },
  {
    name: 'Ecosprin 75mg Tablet',
    salt: 'Aspirin (75mg) Gastro-resistant',
    manufacturer: 'USV Ltd',
    category: 'Cardiac & BP',
    dosageForm: 'tablet',
    dosage: 'Strip of 14 Tablets',
    priceInr: 6,
    mrpInr: 8,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 15,
    description: 'Low-dose antiplatelet medicine for cardiac prevention.',
    symptoms: ['heart', 'cardiac', 'blood thinner'],
  },
  {
    name: 'Glycomet-GP 1 Tablet PR',
    salt: 'Glimepiride (1mg) + Metformin (500mg)',
    manufacturer: 'USV Ltd',
    category: 'Diabetes Cold-Chain',
    dosageForm: 'tablet',
    dosage: 'Strip of 15 Tablets',
    priceInr: 142,
    mrpInr: 165,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 15,
    description: 'Dual-action oral glycemic control for Type 2 diabetes management.',
    symptoms: ['diabetes', 'sugar', 'metformin'],
  },
  {
    name: 'NovoRapid FlexPen 100U/mL',
    salt: 'Insulin Aspart (100 IU/mL)',
    manufacturer: 'Novo Nordisk',
    category: 'Diabetes Cold-Chain',
    dosageForm: 'pen',
    dosage: '3mL Rapid-Acting Pen',
    priceInr: 795,
    mrpInr: 890,
    coldChain: true,
    rxRequired: true,
    etaMinutes: 16,
    description: 'Mealtime rapid-acting insulin shipped in 2°C–8°C thermal cryo-pod.',
    symptoms: ['diabetes', 'insulin', 'sugar'],
  },
  {
    name: 'Azithral 500mg Tablet',
    salt: 'Azithromycin (500mg)',
    manufacturer: 'Alembic Pharma',
    category: 'Antibiotics',
    dosageForm: 'tablet',
    dosage: 'Strip of 5 Tablets',
    priceInr: 118,
    mrpInr: 135,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 15,
    description: 'Broad-spectrum macrolide antibiotic for respiratory and bacterial infections.',
    symptoms: ['infection', 'throat infection', 'fever', 'bacterial'],
  },
  {
    name: 'Augmentin 625 Duo Tablet',
    salt: 'Amoxicillin (500mg) + Clavulanic Acid (125mg)',
    manufacturer: 'GlaxoSmithKline',
    category: 'Antibiotics',
    dosageForm: 'tablet',
    dosage: 'Strip of 10 Tablets',
    priceInr: 201,
    mrpInr: 235,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 15,
    description: 'Prescribed beta-lactam antibiotic for sinus, dental, and respiratory infections.',
    symptoms: ['infection', 'dental', 'sinus', 'antibiotic'],
  },
  {
    name: 'Asthalin 100mcg Inhaler',
    salt: 'Salbutamol (100mcg)',
    manufacturer: 'Cipla Ltd',
    category: 'Respiratory & Skin',
    dosageForm: 'inhaler',
    dosage: '200 Metered Doses',
    priceInr: 158,
    mrpInr: 185,
    coldChain: false,
    rxRequired: true,
    etaMinutes: 14,
    description: 'Fast-acting bronchodilator rescue inhaler for asthma and wheezing.',
    symptoms: ['asthma', 'breathing', 'wheezing', 'inhaler'],
  },
  {
    name: 'Volini Pain Relief Gel',
    salt: 'Diclofenac Diethylamine + Methyl Salicylate',
    manufacturer: 'Sun Pharma',
    category: 'Respiratory & Skin',
    dosageForm: 'cream',
    dosage: '75g Tube',
    priceInr: 215,
    mrpInr: 255,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 12,
    description: 'Deep-penetrating topical relief for sprains, back pain, and joint soreness.',
    symptoms: ['sprain', 'back pain', 'joint pain', 'muscle'],
  },
  {
    name: 'Refresh Tears Eye Drops',
    salt: 'Carboxymethylcellulose Sodium (0.5%)',
    manufacturer: 'Allergan India',
    category: 'Respiratory & Skin',
    dosageForm: 'drops',
    dosage: '10ml Sterile Dropper',
    priceInr: 146,
    mrpInr: 168,
    coldChain: false,
    rxRequired: false,
    etaMinutes: 13,
    description: 'Lubricating artificial tears for dry eyes and screen strain.',
    symptoms: ['eye', 'dry eyes', 'irritation', 'screen strain'],
  },
]

interface TemplateFamily {
  brandPrefix: string
  salt: string
  category: Exclude<MedicineCategory, 'All'>
  dosageForm: DosageForm
  strengths: string[]
  packLabel: string
  basePrice: number
  coldChain: boolean
  rxRequired: boolean
  symptoms: string[]
  desc: string
}

const MANUFACTURERS = [
  'Sun Pharma',
  'Cipla Ltd',
  'Dr. Reddy’s Labs',
  'Micro Labs',
  'Alkem Laboratories',
  'Torrent Pharma',
  'Lupin Ltd',
  'Mankind Pharma',
  'Zydus Cadila',
  'Abbott Healthcare',
  'Glenmark Pharma',
  'GSK India',
]

const PHARMA_FAMILIES: TemplateFamily[] = [
  {
    brandPrefix: 'Paracip',
    salt: 'Paracetamol',
    category: 'Pain & Fever',
    dosageForm: 'tablet',
    strengths: ['500mg', '650mg', '1000mg SR'],
    packLabel: 'Strip of 15 Tablets',
    basePrice: 24,
    coldChain: false,
    rxRequired: false,
    symptoms: ['fever', 'pain', 'headache'],
    desc: 'Gentle antipyretic and analgesic formulation.',
  },
  {
    brandPrefix: 'Zerodol',
    salt: 'Aceclofenac + Paracetamol',
    category: 'Pain & Fever',
    dosageForm: 'tablet',
    strengths: ['100mg', '100/325mg P', '200mg SR', 'SP Forte'],
    packLabel: 'Strip of 10 Tablets',
    basePrice: 68,
    coldChain: false,
    rxRequired: true,
    symptoms: ['pain', 'joint', 'swelling', 'back pain'],
    desc: 'Targeted musculoskeletal pain and inflammation care.',
  },
  {
    brandPrefix: 'Brufen',
    salt: 'Ibuprofen',
    category: 'Pain & Fever',
    dosageForm: 'tablet',
    strengths: ['200mg', '400mg', '600mg'],
    packLabel: 'Strip of 15 Tablets',
    basePrice: 28,
    coldChain: false,
    rxRequired: false,
    symptoms: ['pain', 'fever', 'toothache'],
    desc: 'Anti-inflammatory relief for acute pain and fever.',
  },
  {
    brandPrefix: 'Naprox',
    salt: 'Naproxen Sodium',
    category: 'Pain & Fever',
    dosageForm: 'tablet',
    strengths: ['250mg', '500mg', 'Plus'],
    packLabel: 'Strip of 10 Tablets',
    basePrice: 74,
    coldChain: false,
    rxRequired: true,
    symptoms: ['migraine', 'arthritis', 'pain'],
    desc: 'Long-acting relief for migraine and joint stiffness.',
  },
  {
    brandPrefix: 'GlucoCare',
    salt: 'Metformin + Glimepiride',
    category: 'Diabetes Cold-Chain',
    dosageForm: 'tablet',
    strengths: ['500/1mg', '500/2mg', '1000/2mg SR', '850mg SR'],
    packLabel: 'Strip of 15 Tablets',
    basePrice: 125,
    coldChain: false,
    rxRequired: true,
    symptoms: ['diabetes', 'sugar', 'glucose'],
    desc: 'Sustained-release blood glucose regulation therapy.',
  },
  {
    brandPrefix: 'CryoInsul',
    salt: 'Human Insulin / Analogue',
    category: 'Diabetes Cold-Chain',
    dosageForm: 'pen',
    strengths: ['100 IU/mL Rapid', '100 IU/mL Basal', '30/70 MixPen', 'Glargine 300U'],
    packLabel: '3mL Cold-Chain Pen',
    basePrice: 590,
    coldChain: true,
    rxRequired: true,
    symptoms: ['diabetes', 'insulin', 'sugar'],
    desc: 'Shipped strictly in 2°C–8°C active thermal pods.',
  },
  {
    brandPrefix: 'SitaMet',
    salt: 'Sitagliptin + Metformin',
    category: 'Diabetes Cold-Chain',
    dosageForm: 'tablet',
    strengths: ['50/500mg', '50/1000mg', '100mg'],
    packLabel: 'Strip of 14 Tablets',
    basePrice: 215,
    coldChain: false,
    rxRequired: true,
    symptoms: ['diabetes', 'sugar'],
    desc: 'DPP-4 inhibitor combination for daily glycemic balance.',
  },
  {
    brandPrefix: 'AllerFree',
    salt: 'Levocetirizine / Fexofenadine',
    category: 'Cold & Allergy',
    dosageForm: 'tablet',
    strengths: ['5mg', '10mg', '120mg', '180mg'],
    packLabel: 'Strip of 10 Tablets',
    basePrice: 84,
    coldChain: false,
    rxRequired: false,
    symptoms: ['allergy', 'cold', 'sneezing', 'itching'],
    desc: 'Non-sedating relief from allergic rhinitis and hives.',
  },
  {
    brandPrefix: 'TusQ-X',
    salt: 'Ambroxol + Terbutaline + Guaiphenesin',
    category: 'Cold & Allergy',
    dosageForm: 'syrup',
    strengths: ['100ml SF', '100ml Junior', '200ml Expectorant'],
    packLabel: 'Sealed Bottle',
    basePrice: 112,
    coldChain: false,
    rxRequired: false,
    symptoms: ['cough', 'mucus', 'chest congestion', 'cold'],
    desc: 'Mucolytic cough syrup that clears chest congestion.',
  },
  {
    brandPrefix: 'Sinarest',
    salt: 'Paracetamol + Phenylephrine + CPM',
    category: 'Cold & Allergy',
    dosageForm: 'tablet',
    strengths: ['New', 'LP', 'Extra', 'Nasal Drop'],
    packLabel: 'Strip of 10 Tablets',
    basePrice: 58,
    coldChain: false,
    rxRequired: false,
    symptoms: ['cold', 'flu', 'sinus', 'fever'],
    desc: 'Multi-symptom cold, sinus headache, and runny nose relief.',
  },
  {
    brandPrefix: 'Razo-D',
    salt: 'Rabeprazole + Domperidone',
    category: 'Digestive Care',
    dosageForm: 'capsule',
    strengths: ['20/30mg SR', '20mg', '40mg IV'],
    packLabel: 'Strip of 15 Capsules',
    basePrice: 148,
    coldChain: false,
    rxRequired: true,
    symptoms: ['acidity', 'gas', 'gerd', 'heartburn'],
    desc: '24-hour acid suppression and motility support.',
  },
  {
    brandPrefix: 'Gelusil',
    salt: 'Aluminium Hydroxide + Magnesium + Simethicone',
    category: 'Digestive Care',
    dosageForm: 'syrup',
    strengths: ['200ml Mint', '400ml Original', '170ml SF'],
    packLabel: 'Antacid Suspension',
    basePrice: 135,
    coldChain: false,
    rxRequired: false,
    symptoms: ['acidity', 'gas', 'indigestion', 'bloating'],
    desc: 'Soothing antacid liquid for fast gas and heartburn relief.',
  },
  {
    brandPrefix: 'ProGut',
    salt: 'Lactobacillus + Prebiotic FOS',
    category: 'Digestive Care',
    dosageForm: 'sachet',
    strengths: ['1g Sachet', '2g Forte', 'ORS Zinc'],
    packLabel: 'Pack of 5 Sachets',
    basePrice: 95,
    coldChain: false,
    rxRequired: false,
    symptoms: ['diarrhea', 'gut', 'dehydration', 'stomach'],
    desc: 'Probiotic gut flora restoration and hydration support.',
  },
  {
    brandPrefix: 'VitaPlus',
    salt: 'Multivitamin + Minerals + Antioxidants',
    category: 'Vitamins & Wellness',
    dosageForm: 'capsule',
    strengths: ['Daily', 'Gold', 'Women', 'Senior 50+'],
    packLabel: 'Strip of 15 Capsules',
    basePrice: 165,
    coldChain: false,
    rxRequired: false,
    symptoms: ['vitamin', 'weakness', 'immunity', 'energy'],
    desc: 'Complete micronutrient support for immunity and stamina.',
  },
  {
    brandPrefix: 'D3-Rise',
    salt: 'Cholecalciferol (Vitamin D3)',
    category: 'Vitamins & Wellness',
    dosageForm: 'sachet',
    strengths: ['60K IU Granules', '1000 IU Drop', '2000 IU Softgel'],
    packLabel: 'Weekly Boost Pack',
    basePrice: 64,
    coldChain: false,
    rxRequired: false,
    symptoms: ['vitamin d', 'bone', 'fatigue', 'vitamin'],
    desc: 'High-bioavailability Vitamin D3 replenishment.',
  },
  {
    brandPrefix: 'Limcee',
    salt: 'Ascorbic Acid (Vitamin C) + Zinc',
    category: 'Vitamins & Wellness',
    dosageForm: 'tablet',
    strengths: ['500mg Chewable', '1000mg Fizz', 'Plus Zinc'],
    packLabel: 'Strip of 15 Tablets',
    basePrice: 32,
    coldChain: false,
    rxRequired: false,
    symptoms: ['immunity', 'vitamin c', 'cold', 'skin'],
    desc: 'Antioxidant Vitamin C chewable tablets for daily immunity.',
  },
  {
    brandPrefix: 'Rosuvas',
    salt: 'Rosuvastatin',
    category: 'Cardiac & BP',
    dosageForm: 'tablet',
    strengths: ['5mg', '10mg', '20mg', 'CV 10/75'],
    packLabel: 'Strip of 15 Tablets',
    basePrice: 175,
    coldChain: false,
    rxRequired: true,
    symptoms: ['cholesterol', 'heart', 'cardiac'],
    desc: 'Lipid-lowering statin therapy for heart health.',
  },
  {
    brandPrefix: 'Amlokind',
    salt: 'Amlodipine + Atenolol / Telmisartan',
    category: 'Cardiac & BP',
    dosageForm: 'tablet',
    strengths: ['5mg', '10mg', 'AT 5/50', 'H 40/12.5'],
    packLabel: 'Strip of 15 Tablets',
    basePrice: 78,
    coldChain: false,
    rxRequired: true,
    symptoms: ['bp', 'blood pressure', 'hypertension', 'heart'],
    desc: 'Steady 24-hour blood pressure and vascular support.',
  },
  {
    brandPrefix: 'Concor',
    salt: 'Bisoprolol Fumarate',
    category: 'Cardiac & BP',
    dosageForm: 'tablet',
    strengths: ['2.5mg', '5mg', '10mg', 'AM 5/5'],
    packLabel: 'Strip of 10 Tablets',
    basePrice: 112,
    coldChain: false,
    rxRequired: true,
    symptoms: ['heart', 'bp', 'pulse', 'cardiac'],
    desc: 'Cardio-selective beta-blocker for rhythm and BP management.',
  },
  {
    brandPrefix: 'Taxim-O',
    salt: 'Cefixime Trihydrate',
    category: 'Antibiotics',
    dosageForm: 'tablet',
    strengths: ['100mg DT', '200mg', '400mg', 'CV 200'],
    packLabel: 'Strip of 10 Tablets',
    basePrice: 114,
    coldChain: false,
    rxRequired: true,
    symptoms: ['infection', 'uti', 'typhoid', 'fever'],
    desc: 'Third-generation cephalosporin prescribed for bacterial infections.',
  },
  {
    brandPrefix: 'Moxikind',
    salt: 'Amoxicillin + Potassium Clavulanate',
    category: 'Antibiotics',
    dosageForm: 'syrup',
    strengths: ['228.5mg Dry Syrup', '457mg Forte', '625mg Tab'],
    packLabel: '30ml Pediatric / Tab',
    basePrice: 98,
    coldChain: false,
    rxRequired: true,
    symptoms: ['infection', 'throat', 'ear infection', 'antibiotic'],
    desc: 'Clinically trusted antibiotic suspension and tablets.',
  },
  {
    brandPrefix: 'Ciplox',
    salt: 'Ciprofloxacin / Ofloxacin',
    category: 'Antibiotics',
    dosageForm: 'drops',
    strengths: ['0.3% Eye/Ear Drop', '250mg', '500mg', 'TZ'],
    packLabel: '10ml Sterile Vial',
    basePrice: 36,
    coldChain: false,
    rxRequired: true,
    symptoms: ['eye infection', 'ear infection', 'infection'],
    desc: 'Broad-spectrum fluoroquinolone for bacterial infections.',
  },
  {
    brandPrefix: 'Budecort',
    salt: 'Budesonide + Formoterol',
    category: 'Respiratory & Skin',
    dosageForm: 'inhaler',
    strengths: ['100mcg', '200mcg', '400mcg', 'Nasal Spray'],
    packLabel: '120 Metered Doses',
    basePrice: 310,
    coldChain: false,
    rxRequired: true,
    symptoms: ['asthma', 'breathing', 'copd', 'inhaler'],
    desc: 'Preventive anti-inflammatory airway inhaler.',
  },
  {
    brandPrefix: 'Soframycin',
    salt: 'Framycetin / Mupirocin',
    category: 'Respiratory & Skin',
    dosageForm: 'cream',
    strengths: ['30g Cream', '15g Ointment', '100g Family'],
    packLabel: 'Topical Skin Tube',
    basePrice: 68,
    coldChain: false,
    rxRequired: false,
    symptoms: ['wound', 'cut', 'burn', 'skin infection'],
    desc: 'Topical antibacterial skin cream for cuts, burns, and minor wounds.',
  },
  {
    brandPrefix: 'Otrivin',
    salt: 'Xylometazoline / Fluticasone',
    category: 'Respiratory & Skin',
    dosageForm: 'drops',
    strengths: ['Oxy 10ml', 'Paediatric', 'Moist Spray'],
    packLabel: '10ml Nasal Spray',
    basePrice: 99,
    coldChain: false,
    rxRequired: false,
    symptoms: ['blocked nose', 'sinus', 'nasal', 'cold'],
    desc: 'Rapid 2-minute nasal decongestion spray.',
  },
]

const VARIANT_SUFFIXES = [
  'Plus',
  'Forte',
  'Advance',
  'SR',
  'Care',
  'Max',
  'Pro',
  'DS',
  'XR',
  'Duo',
  'Rapid',
  'Prime',
  'Relief',
  'Active',
  'Ultra',
]

function buildItem(raw: RawMed, index: number): MedicineItem {
  const accent = CATEGORY_ACCENT[raw.category]
  const searchIndex = [
    raw.name,
    raw.salt,
    raw.manufacturer,
    raw.category,
    raw.dosageForm,
    raw.dosage,
    ...raw.symptoms,
    raw.coldChain ? 'cold-chain cryo' : '',
    raw.rxRequired ? 'rx prescription' : 'otc',
  ]
    .join(' ')
    .toLowerCase()

  return {
    ...raw,
    id: `med-${index + 1}`,
    inStock: true,
    accent,
    searchIndex,
  }
}

function generate1000Medicines(): MedicineItem[] {
  // Interleave curated flagship medicines across dosage forms so storefront displays rich variety first
  const byForm = new Map<DosageForm, RawMed[]>()
  for (const med of CURATED_MEDICINES) {
    const list = byForm.get(med.dosageForm) ?? []
    list.push(med)
    byForm.set(med.dosageForm, list)
  }
  const interleavedCurated: RawMed[] = []
  const formQueues = Array.from(byForm.values())
  let added = true
  while (added) {
    added = false
    for (const q of formQueues) {
      const next = q.shift()
      if (next) {
        interleavedCurated.push(next)
        added = true
      }
    }
  }

  const items: MedicineItem[] = interleavedCurated.map((raw, idx) => buildItem(raw, idx))

  let counter = 0
  while (items.length < 1000) {
    const family = PHARMA_FAMILIES[counter % PHARMA_FAMILIES.length]
    const strength =
      family.strengths[Math.floor(counter / PHARMA_FAMILIES.length) % family.strengths.length]
    const mfg = MANUFACTURERS[(counter * 3 + Math.floor(counter / 7)) % MANUFACTURERS.length]
    const suffixIdx = Math.floor(counter / (PHARMA_FAMILIES.length * family.strengths.length))
    const suffix = suffixIdx > 0 ? ` ${VARIANT_SUFFIXES[(suffixIdx - 1) % VARIANT_SUFFIXES.length]}` : ''
    const batchNum = suffixIdx >= VARIANT_SUFFIXES.length ? `-${suffixIdx}` : ''

    const priceJitter = (counter % 9) * 6
    const priceInr = Math.max(12, family.basePrice + priceJitter)
    const mrpInr = Math.round(priceInr * 1.16)
    const etaMinutes = 11 + (counter % 8)

    const raw: RawMed = {
      name: `${family.brandPrefix}${suffix}${batchNum} ${strength}`,
      salt: `${family.salt} (${strength})`,
      manufacturer: mfg,
      category: family.category,
      dosageForm: family.dosageForm,
      dosage: family.packLabel,
      priceInr,
      mrpInr,
      coldChain: family.coldChain,
      rxRequired: family.rxRequired,
      etaMinutes,
      description: `${family.desc} Manufactured by ${mfg} with verified batch expiry.`,
      symptoms: family.symptoms,
    }

    items.push(buildItem(raw, items.length))
    counter += 1
  }

  return items
}

export const MEDICINE_CATALOG: MedicineItem[] = generate1000Medicines()
