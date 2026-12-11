import type { DosageForm } from '../../data/medicineData'

interface MedicineImageProps {
  name: string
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

/**
 * Displays real studio product photography mapped to each medicine's dosage form.
 */
export function MedicineImage({
  name,
  dosageForm,
  accent,
  coldChain = false,
  size = 'lg',
}: MedicineImageProps) {
  const src = IMAGE_BY_FORM[dosageForm] ?? IMAGE_BY_FORM.tablet
  const monogram = name.slice(0, 3).toUpperCase()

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
      className="relative w-full h-36 rounded-xl overflow-hidden border border-white/15 bg-[#070b14] group"
      style={{ boxShadow: `inset 0 0 24px ${accent}1f` }}
    >
      <img
        src={src}
        alt={name}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#05070B]/85 via-transparent to-transparent pointer-events-none" />

      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
        <span
          className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm border"
          style={{ color: accent, borderColor: `${accent}66` }}
        >
          {monogram} • {dosageForm.toUpperCase()}
        </span>
        <span className="font-mono text-[9px] text-slate-300 bg-black/60 px-2 py-0.5 rounded">
          GENUINE PACK
        </span>
      </div>
    </div>
  )
}
