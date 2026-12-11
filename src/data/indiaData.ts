export interface IndiaDeliveryInfo {
  pincode: string
  city: string
  state: string
  hubName: string
  etaLabel: string
  speedTier: '15-Min Metro Express' | '30-Min City Express' | 'Same-Day Pan-India'
}

export interface IndiaCityPreset {
  pincode: string
  city: string
  state: string
  etaLabel: string
}

export const INDIA_CITY_PRESETS: IndiaCityPreset[] = [
  { pincode: '110001', city: 'New Delhi', state: 'Delhi NCR', etaLabel: '15 mins' },
  { pincode: '400001', city: 'Mumbai', state: 'Maharashtra', etaLabel: '15 mins' },
  { pincode: '560038', city: 'Bengaluru', state: 'Karnataka', etaLabel: '15 mins' },
  { pincode: '700001', city: 'Kolkata', state: 'West Bengal', etaLabel: '15 mins' },
  { pincode: '600001', city: 'Chennai', state: 'Tamil Nadu', etaLabel: '15 mins' },
  { pincode: '500001', city: 'Hyderabad', state: 'Telangana', etaLabel: '15 mins' },
  { pincode: '411001', city: 'Pune', state: 'Maharashtra', etaLabel: '18 mins' },
  { pincode: '380001', city: 'Ahmedabad', state: 'Gujarat', etaLabel: '18 mins' },
  { pincode: '302001', city: 'Jaipur', state: 'Rajasthan', etaLabel: '20 mins' },
  { pincode: '226001', city: 'Lucknow', state: 'Uttar Pradesh', etaLabel: '20 mins' },
  { pincode: '800001', city: 'Patna', state: 'Bihar', etaLabel: '25 mins' },
  { pincode: '781001', city: 'Guwahati', state: 'Assam', etaLabel: '25 mins' },
]

const EXACT_PIN_MAP: Record<string, { city: string; state: string }> = {
  '110001': { city: 'New Delhi', state: 'Delhi NCR' },
  '122001': { city: 'Gurugram', state: 'Haryana' },
  '201301': { city: 'Noida', state: 'Uttar Pradesh' },
  '400001': { city: 'Mumbai', state: 'Maharashtra' },
  '411001': { city: 'Pune', state: 'Maharashtra' },
  '560038': { city: 'Bengaluru', state: 'Karnataka' },
  '700001': { city: 'Kolkata', state: 'West Bengal' },
  '600001': { city: 'Chennai', state: 'Tamil Nadu' },
  '500001': { city: 'Hyderabad', state: 'Telangana' },
  '380001': { city: 'Ahmedabad', state: 'Gujarat' },
  '302001': { city: 'Jaipur', state: 'Rajasthan' },
  '226001': { city: 'Lucknow', state: 'Uttar Pradesh' },
  '800001': { city: 'Patna', state: 'Bihar' },
  '781001': { city: 'Guwahati', state: 'Assam' },
  '160001': { city: 'Chandigarh', state: 'Chandigarh' },
  '462001': { city: 'Bhopal', state: 'Madhya Pradesh' },
  '751001': { city: 'Bhubaneswar', state: 'Odisha' },
  '682001': { city: 'Kochi', state: 'Kerala' },
}

const PIN_PREFIX_REGIONS: Array<{
  min: number
  max: number
  city: string
  state: string
  express: boolean
}> = [
  { min: 11, max: 11, city: 'Delhi NCR', state: 'Delhi', express: true },
  { min: 12, max: 13, city: 'Gurugram / NCR', state: 'Haryana', express: true },
  { min: 14, max: 16, city: 'Chandigarh / Ludhiana', state: 'Punjab', express: false },
  { min: 17, max: 19, city: 'Shimla / Jammu', state: 'Himachal & J&K', express: false },
  { min: 20, max: 28, city: 'Lucknow / Noida', state: 'Uttar Pradesh & UK', express: true },
  { min: 30, max: 34, city: 'Jaipur / Udaipur', state: 'Rajasthan', express: true },
  { min: 36, max: 39, city: 'Ahmedabad / Surat', state: 'Gujarat', express: true },
  { min: 40, max: 44, city: 'Mumbai / Pune / Nagpur', state: 'Maharashtra', express: true },
  { min: 45, max: 49, city: 'Indore / Bhopal / Raipur', state: 'MP & Chhattisgarh', express: false },
  { min: 50, max: 53, city: 'Hyderabad / Vizag', state: 'Telangana & AP', express: true },
  { min: 56, max: 59, city: 'Bengaluru / Mysuru', state: 'Karnataka', express: true },
  { min: 60, max: 66, city: 'Chennai / Coimbatore', state: 'Tamil Nadu', express: true },
  { min: 67, max: 69, city: 'Kochi / Trivandrum', state: 'Kerala', express: false },
  { min: 70, max: 74, city: 'Kolkata / Siliguri', state: 'West Bengal', express: true },
  { min: 75, max: 77, city: 'Bhubaneswar / Cuttack', state: 'Odisha', express: false },
  { min: 78, max: 79, city: 'Guwahati / North-East', state: 'Assam & NE States', express: false },
  { min: 80, max: 85, city: 'Patna / Ranchi', state: 'Bihar & Jharkhand', express: false },
]

/**
 * Resolves any 6-digit Indian pincode into city, state, nearest pharmacy hub, and ETA.
 */
export function resolveIndiaPincode(pincode: string): IndiaDeliveryInfo {
  const clean = pincode.replace(/\D/g, '').slice(0, 6)
  const exact = EXACT_PIN_MAP[clean]
  if (exact) {
    return {
      pincode: clean,
      city: exact.city,
      state: exact.state,
      hubName: `${exact.city} Bio-Hub (${clean})`,
      etaLabel: '15–20 mins',
      speedTier: '15-Min Metro Express',
    }
  }

  const prefix = Number.parseInt(clean.slice(0, 2), 10)
  const region = PIN_PREFIX_REGIONS.find((r) => prefix >= r.min && prefix <= r.max)

  if (region) {
    return {
      pincode: clean,
      city: region.city,
      state: region.state,
      hubName: `${region.state} Express Hub (${clean})`,
      etaLabel: region.express ? '20–30 mins' : 'Same-Day Express',
      speedTier: region.express ? '30-Min City Express' : 'Same-Day Pan-India',
    }
  }

  return {
    pincode: clean || '110001',
    city: 'Pan-India Serviceable',
    state: 'India',
    hubName: `National Partner Hub (${clean || '110001'})`,
    etaLabel: 'Same-Day / 24h',
    speedTier: 'Same-Day Pan-India',
  }
}
