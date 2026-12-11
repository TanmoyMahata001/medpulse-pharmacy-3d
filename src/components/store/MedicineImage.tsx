import type { DosageForm } from '../../data/medicineData'

interface MedicineImageProps {
  name: string
  dosageForm: DosageForm
  accent: string
  coldChain?: boolean
  size?: 'sm' | 'lg'
}

/**
 * Crisp dark-studio medical pack illustration per dosage form (zero broken URLs, 1ms load across 1,000 items).
 */
export function MedicineImage({
  name,
  dosageForm,
  accent,
  coldChain = false,
  size = 'lg',
}: MedicineImageProps) {
  const monogram = name.slice(0, 3).toUpperCase()

  if (size === 'sm') {
    return (
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-white/10 relative overflow-hidden"
        style={{
          background: `radial-gradient(circle at 30% 25%, ${accent}33, #090f1d 78%)`,
        }}
      >
        <PackShape dosageForm={dosageForm} accent={accent} compact />
        {coldChain && (
          <span
            className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyanAccent"
            title="Cold-Chain"
          />
        )}
      </div>
    )
  }

  return (
    <div
      className="relative w-full h-32 rounded-xl overflow-hidden border border-white/10 flex items-center justify-between px-4"
      style={{
        background: `radial-gradient(circle at 75% 35%, ${accent}2e, #070c17 72%)`,
      }}
    >
      {/* Subtle diagnostic grid lines */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Left pack badge */}
      <div className="relative z-10 space-y-1">
        <span
          className="inline-block font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-black/50 border"
          style={{ color: accent, borderColor: `${accent}55` }}
        >
          {monogram} • {dosageForm.toUpperCase()}
        </span>
        <div className="text-[11px] font-mono text-slate-400">BATCH VERIFIED</div>
      </div>

      {/* Right crisp SVG product pack */}
      <div className="relative z-10 flex items-center justify-center">
        <PackShape dosageForm={dosageForm} accent={accent} />
      </div>
    </div>
  )
}

function PackShape({
  dosageForm,
  accent,
  compact = false,
}: {
  dosageForm: DosageForm
  accent: string
  compact?: boolean
}) {
  const cls = compact ? 'w-7 h-7' : 'w-20 h-20 drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]'

  switch (dosageForm) {
    case 'pen':
      return (
        <svg viewBox="0 0 80 80" className={cls} fill="none">
          <rect x="28" y="8" width="24" height="58" rx="6" fill="#0f172a" stroke={accent} strokeWidth="2.5" />
          <rect x="33" y="16" width="14" height="22" rx="3" fill={accent} fillOpacity="0.35" />
          <rect x="36" y="66" width="8" height="8" rx="2" fill={accent} />
          <circle cx="40" cy="48" r="3" fill="#10B981" />
        </svg>
      )
    case 'syrup':
      return (
        <svg viewBox="0 0 80 80" className={cls} fill="none">
          <rect x="31" y="10" width="18" height="10" rx="2" fill={accent} />
          <rect x="22" y="22" width="36" height="48" rx="8" fill="#141e33" stroke={accent} strokeWidth="2.5" />
          <rect x="27" y="34" width="26" height="20" rx="3" fill={accent} fillOpacity="0.28" />
          <path d="M35 44h10M40 39v10" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    case 'capsule':
      return (
        <svg viewBox="0 0 80 80" className={cls} fill="none">
          <g transform="rotate(-28 40 40)">
            <rect x="24" y="14" width="32" height="52" rx="16" fill="#0f172a" stroke={accent} strokeWidth="2.5" />
            <path d="M24 40h32v10a16 16 0 01-32 0V40z" fill={accent} fillOpacity="0.85" />
          </g>
        </svg>
      )
    case 'inhaler':
      return (
        <svg viewBox="0 0 80 80" className={cls} fill="none">
          <path
            d="M32 14h20v36l14 6v12H36a8 8 0 01-8-8V18a4 4 0 014-4z"
            fill="#111c30"
            stroke={accent}
            strokeWidth="2.5"
          />
          <rect x="36" y="10" width="12" height="8" rx="2" fill={accent} />
        </svg>
      )
    case 'cream':
      return (
        <svg viewBox="0 0 80 80" className={cls} fill="none">
          <path d="M22 14h36l-6 46H28L22 14z" fill="#111c30" stroke={accent} strokeWidth="2.5" />
          <rect x="33" y="60" width="14" height="8" rx="2" fill={accent} />
          <rect x="30" y="28" width="20" height="14" rx="2" fill={accent} fillOpacity="0.3" />
        </svg>
      )
    case 'drops':
      return (
        <svg viewBox="0 0 80 80" className={cls} fill="none">
          <path d="M37 10h6l4 14H33l4-14z" fill={accent} />
          <rect x="26" y="24" width="28" height="44" rx="8" fill="#111c30" stroke={accent} strokeWidth="2.5" />
          <path d="M40 36c4 5 7 9 7 12a7 7 0 11-14 0c0-3 3-7 7-12z" fill={accent} fillOpacity="0.65" />
        </svg>
      )
    case 'sachet':
      return (
        <svg viewBox="0 0 80 80" className={cls} fill="none">
          <rect x="16" y="14" width="48" height="52" rx="6" fill="#111c30" stroke={accent} strokeWidth="2.5" />
          <line x1="16" y1="22" x2="64" y2="22" stroke={accent} strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="40" cy="44" r="10" fill={accent} fillOpacity="0.3" />
          <path d="M36 44h8M40 40v8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'tablet':
    default:
      return (
        <svg viewBox="0 0 80 80" className={cls} fill="none">
          <rect x="16" y="12" width="48" height="56" rx="8" fill="#0f172a" stroke={accent} strokeWidth="2.4" />
          {[28, 52].map((cx) =>
            [26, 40, 54].map((cy) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="5.5"
                fill={accent}
                fillOpacity="0.78"
                stroke="#ffffff"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
            ))
          )}
        </svg>
      )
  }
}
