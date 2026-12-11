import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  FileUp,
  Plus,
  ShieldCheck,
  ThermometerSnowflake,
  Zap,
  ArrowRight,
} from 'lucide-react'
import {
  MEDICINE_CATALOG,
  MEDICINE_CATEGORIES,
  PHARMACY_BRAND,
  type MedicineCategory,
  type MedicineItem,
} from '../../data/medicineData'
import { resolveIndiaPincode } from '../../data/indiaData'
import { MedicineImage } from '../store/MedicineImage'

interface HeroSectionProps {
  pincode: string
  searchQuery: string
  onSearchChange: (query: string) => void
  onSelectCategory: (cat: MedicineCategory) => void
  onAddToCart: (med: MedicineItem) => void
  onGoToStore: () => void
  onGoToUploadRx: () => void
}

export function HeroSection({
  pincode,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onAddToCart,
  onGoToStore,
  onGoToUploadRx,
}: HeroSectionProps) {
  const deliveryInfo = resolveIndiaPincode(pincode)
  const quickMatches = useMemo(() => {
    const tokens = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
    if (tokens.length === 0) return []
    return MEDICINE_CATALOG.filter((m) => tokens.every((tok) => m.searchIndex.includes(tok))).slice(
      0,
      5
    )
  }, [searchQuery])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onGoToStore()
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-24 sm:pb-16 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-mintAccent/30">
            <span className="w-2 h-2 rounded-full bg-mintAccent animate-pulse" />
            <span className="font-mono text-[11px] sm:text-xs text-slate-200">
              All-India Delivery • {deliveryInfo.city} ({deliveryInfo.pincode}) • {deliveryInfo.etaLabel}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
            Order Genuine{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyanAccent via-mintAccent to-indigoAccent">
              Medicines All Over India
            </span>{' '}
            in Minutes
          </h1>

          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl leading-relaxed">
            Serving 19,000+ Indian pincodes across all 28 states &amp; 8 UTs — search 1,000+
            medicines, upload your prescription, and track cold-chain delivery live in 3D.
          </p>

          {/* Instant Medicine Search Box */}
          <div className="relative max-w-2xl">
            <form
              onSubmit={handleSearchSubmit}
              className="glass-panel rounded-2xl p-1.5 flex items-center gap-2 border-cyanAccent/35"
            >
              <Search className="w-5 h-5 text-cyanAccent ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search 1,000+ medicines: Dolo 650, Insulin, Azithral, fever, acidity..."
                className="flex-1 bg-transparent py-2.5 px-2 text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-cyanAccent text-obsidian font-semibold text-xs sm:text-sm hover:brightness-110 transition-all shrink-0"
              >
                Search
              </button>
            </form>

            {/* Live Instant Dropdown Matches with Thumbnails */}
            {quickMatches.length > 0 && (
              <div className="mt-2 glass-panel rounded-2xl p-2 space-y-1.5 border-cyanAccent/30">
                {quickMatches.map((med) => (
                  <div
                    key={med.id}
                    className="flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl hover:bg-white/5 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={onGoToStore}
                      className="flex items-center gap-3 text-left flex-1 min-w-0"
                    >
                      <MedicineImage
                        name={med.name}
                        category={med.category}
                        dosageForm={med.dosageForm}
                        accent={med.accent}
                        coldChain={med.coldChain}
                        size="sm"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs sm:text-sm font-semibold text-white truncate">
                          {med.name}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 truncate">
                          {med.salt} • ₹{med.priceInr} • {med.etaMinutes}m ETA
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(med)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-mintAccent/15 hover:bg-mintAccent/25 border border-mintAccent/40 text-mintAccent text-xs font-semibold shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {MEDICINE_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onSelectCategory(cat)
                  onGoToStore()
                }}
                className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-cyanAccent/15 border border-white/10 hover:border-cyanAccent/40 text-xs text-slate-200 hover:text-cyanAccent transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={onGoToStore}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyanAccent text-obsidian font-semibold text-sm hover:brightness-110 transition-all shadow-[0_0_25px_rgba(0,240,255,0.28)]"
            >
              <span>Browse 1,000+ Medicines</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onGoToUploadRx}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-panel hover:border-mintAccent/50 text-white font-semibold text-sm transition-all"
            >
              <FileUp className="w-4 h-4 text-mintAccent" />
              <span>Upload Prescription (Rx)</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {PHARMACY_BRAND.trustStats.map((stat) => (
              <div key={stat.label} className="glass-panel rounded-xl p-3.5">
                <div className="font-mono text-lg sm:text-xl font-bold text-cyanAccent">
                  {stat.value}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col items-end justify-center lg:pb-16 lg:min-h-[380px] pointer-events-none"
        >
          <div className="w-full sm:w-80 space-y-3 pointer-events-auto">
            <div className="glass-panel rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-mintAccent/15 border border-mintAccent/40 flex items-center justify-center text-mintAccent shrink-0">
                <ThermometerSnowflake className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-xs text-mintAccent">COLD-CHAIN CERTIFIED</div>
                <div className="text-sm font-semibold text-white">2°C–8°C Active Cryo-Pods</div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyanAccent/15 border border-cyanAccent/40 flex items-center justify-center text-cyanAccent shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-xs text-cyanAccent">HYPERLOCAL HUBS</div>
                <div className="text-sm font-semibold text-white">15-Min Rapid Dispatch</div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigoAccent/15 border border-indigoAccent/40 flex items-center justify-center text-indigoAccent shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-xs text-indigoAccent">LICENSED PHARMACY</div>
                <div className="text-sm font-semibold text-white">100% Authentic Batches</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
