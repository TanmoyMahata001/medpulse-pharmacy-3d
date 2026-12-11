import type { DosageForm, MedicineCategory } from '../../data/medicineData'

interface MedicineImageProps {
  name: string
  salt?: string
  manufacturer?: string
  dosage?: string
  category?: Exclude<MedicineCategory, 'All'>
  dosageForm: DosageForm
  accent: string
  coldChain?: boolean
  size?: 'sm' | 'lg'
}

const IMAGE_BY_FORM: Record<DosageForm, string> = {
  tablet: '/images/medicines/tablet.jpg',
  capsule: '/images/medicines/capsule.jpg',
  syrup: '/images/medicines/syrup.jpg',
  pen: '/images/medicines/pen.jpg',
  inhaler: '/images/medicines/inhaler.jpg',
  cream: '/images/medicines/cream.jpg',
  drops: '/images/medicines/drops.jpg',
  sachet: '/images/medicines/sachet.jpg',
}

function resolveProductPhoto(
  name: string,
  dosageForm: DosageForm,
  category?: Exclude<MedicineCategory, 'All'>
): string {
  if (dosageForm !== 'tablet') {
    return IMAGE_BY_FORM[dosageForm] ?? IMAGE_BY_FORM.tablet
  }

  const lower = name.toLowerCase()
  if (category === 'Antibiotics' || lower.includes('azithral') || lower.includes('augmentin')) {
    return '/images/medicines/antibiotic-box.jpg'
  }
  if (category === 'Cold & Allergy' || lower.includes('cetzine') || lower.includes('montair')) {
    return '/images/medicines/allergy-pack.jpg'
  }
  if (
    category === 'Cardiac & BP' ||
    lower.includes('combiflam') ||
    lower.includes('brufen') ||
    lower.includes('zerodol') ||
    lower.includes('atorva') ||
    lower.includes('telma')
  ) {
    return '/images/medicines/tablet-red.jpg'
  }

  return IMAGE_BY_FORM.tablet
}

function hashMedicineName(name: string): number {
  let h = 0
  for (let i = 0; i < name.length; i++) {
    h = (h * 31 + name.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

const HUE_SHIFTS = [0, 18, -22, 34, -40, 65, 115, -75, 150, -110]

/**
 * Displays category-matched studio product photography with unique per-medicine brand label & lighting.
 */
export function MedicineImage({
  name,
  salt,
  manufacturer,
  dosage,
  category,
  dosageForm,
  accent,
  coldChain = false,
  size = 'lg',
}: MedicineImageProps) {
  const src = resolveProductPhoto(name, dosageForm, category)
  const hash = hashMedicineName(name)
  const hueDeg = HUE_SHIFTS[hash % HUE_SHIFTS.length]
  const shortBrand = name.split(' ').slice(0, 2).join(' ').toUpperCase()

  if (size === 'sm') {
    return (
      <div
        className="w-12 h-12 rounded-xl shrink-0 border border-white/15 relative overflow-hidden bg-[#070b14]"
        style={{ boxShadow: `0 0 12px ${accent}22` }}
      >
        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          style={{ filter: `hue-rotate(${hueDeg}deg) saturate(1.12)` }}
          className="w-full h-full object-cover"
        />
        {coldChain && (
          <span
            className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyanAccent ring-2 ring-[#070b14]"
            title="Cold-Chain 2°C–8°C"
          />
        )}
      </div>
    )
  }

  return (
    <div
      className="relative w-full h-40 rounded-xl overflow-hidden border border-white/15 bg-[#070b14] group"
      style={{ boxShadow: `inset 0 0 28px ${accent}24` }}
    >
      <img
        src={src}
        alt={name}
        loading="lazy"
        decoding="async"
        style={{ filter: `hue-rotate(${hueDeg}deg) saturate(1.15)` }}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#05070B]/95 via-[#05070B]/25 to-transparent pointer-events-none" />

      {/* Top pack form tag */}
      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
        <span
          className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-black/75 border"
          style={{ color: accent, borderColor: `${accent}66` }}
        >
          {dosageForm.toUpperCase()}
        </span>
        {manufacturer && (
          <span className="font-mono text-[9px] text-slate-200 bg-black/70 px-2 py-0.5 rounded truncate max-w-[140px]">
            {manufacturer}
          </span>
        )}
      </div>

      {/* Bottom printed pharmaceutical label strip unique to this medicine */}
      <div className="absolute bottom-2 left-2.5 right-2.5 rounded-lg bg-[#070b14]/88 border border-white/15 px-2.5 py-1.5 flex items-center justify-between gap-2 pointer-events-none">
        <div className="min-w-0">
          <div className="font-display text-xs font-bold text-white truncate tracking-wide">
            {shortBrand}
          </div>
          {salt && (
            <div className="font-mono text-[9px] text-slate-300 truncate">{salt}</div>
          )}
        </div>
        {dosage && (
          <span
            className="font-mono text-[9px] px-1.5 py-0.5 rounded shrink-0 bg-white/10 text-slate-200"
            style={{ borderLeft: `2px solid ${accent}` }}
          >
            {dosage.replace('Strip of ', '').replace('Pre-filled ', '')}
          </span>
        )}
      </div>
    </div>
  )
}
