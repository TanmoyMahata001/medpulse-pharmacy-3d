import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  Plus,
  Minus,
  ThermometerSnowflake,
  ShieldAlert,
  Clock,
  ShoppingBag,
  Sparkles,
  ChevronDown,
} from 'lucide-react'
import {
  MEDICINE_CATALOG,
  MEDICINE_CATEGORIES,
  type MedicineCategory,
  type MedicineItem,
} from '../../data/medicineData'
import { MedicineImage } from '../store/MedicineImage'

export interface CartEntry {
  medicine: MedicineItem
  quantity: number
}

interface MedicineStoreSectionProps {
  searchQuery: string
  onSearchChange: (q: string) => void
  selectedCategory: MedicineCategory
  onSelectCategory: (cat: MedicineCategory) => void
  cart: Record<string, CartEntry>
  onAddToCart: (med: MedicineItem) => void
  onDecrementCart: (medId: string) => void
  onOpenCart: () => void
}

const PAGE_SIZE = 24

export function MedicineStoreSection({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  cart,
  onAddToCart,
  onDecrementCart,
  onOpenCart,
}: MedicineStoreSectionProps) {
  const [coldChainOnly, setColdChainOnly] = useState(false)
  const [otcOnly, setOtcOnly] = useState(false)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [searchQuery, selectedCategory, coldChainOnly, otcOnly])

  const filteredMedicines = useMemo(() => {
    const tokens = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)

    return MEDICINE_CATALOG.filter((med) => {
      if (selectedCategory !== 'All' && med.category !== selectedCategory) return false
      if (coldChainOnly && !med.coldChain) return false
      if (otcOnly && med.rxRequired) return false
      if (tokens.length === 0) return true
      return tokens.every((tok) => med.searchIndex.includes(tok))
    })
  }, [searchQuery, selectedCategory, coldChainOnly, otcOnly])

  const displayedMedicines = useMemo(
    () => filteredMedicines.slice(0, visibleCount),
    [filteredMedicines, visibleCount]
  )

  const totalCartItems = Object.values(cart).reduce((sum, entry) => sum + entry.quantity, 0)
  const hasMore = displayedMedicines.length < filteredMedicines.length

  return (
    <section id="store" className="relative min-h-screen py-24 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-cyanAccent/30">
              <Sparkles className="w-3.5 h-3.5 text-cyanAccent" />
              <span className="font-mono text-xs text-cyanAccent uppercase tracking-wider">
                {MEDICINE_CATALOG.length.toLocaleString()} Medicines Live In Stock
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Search &amp; Order Genuine Medicines
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Instant search across 1,000+ tablets, syrups, insulin pens, inhalers, creams, and
              supplements with 15-minute hub dispatch.
            </p>
          </div>

          {totalCartItems > 0 && (
            <button
              onClick={onOpenCart}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyanAccent to-mintAccent text-obsidian font-display font-bold text-sm shadow-[0_0_25px_rgba(0,240,255,0.28)] self-start lg:self-auto"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>View Cart ({totalCartItems}) &amp; Checkout</span>
            </button>
          )}
        </div>

        {/* Search + Filter Bar */}
        <div className="glass-panel rounded-2xl p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-cyanAccent absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search 1,000 medicines (e.g. Dolo, Azithral, Montair, Insulin, Cipla, inhaler, fever)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-obsidian/80 border border-white/10 focus:border-cyanAccent focus:outline-none text-sm text-white placeholder:text-slate-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setColdChainOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-colors ${
                  coldChainOnly
                    ? 'bg-cyanAccent/20 border-cyanAccent text-cyanAccent'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                <ThermometerSnowflake className="w-3.5 h-3.5" />
                <span>Cold-Chain Only</span>
              </button>

              <button
                onClick={() => setOtcOnly((v) => !v)}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-colors ${
                  otcOnly
                    ? 'bg-mintAccent/20 border-mintAccent text-mintAccent'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                No Rx Needed (OTC)
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-2">
              {MEDICINE_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    onClick={() => onSelectCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      active
                        ? 'bg-cyanAccent text-obsidian font-semibold'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <div className="font-mono text-[11px] text-slate-400">
              Showing{' '}
              <span className="text-cyanAccent font-semibold">
                {displayedMedicines.length.toLocaleString()}
              </span>{' '}
              of{' '}
              <span className="text-white font-semibold">
                {filteredMedicines.length.toLocaleString()}
              </span>{' '}
              matches
            </div>
          </div>
        </div>

        {/* Medicine Cards Grid */}
        {filteredMedicines.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center space-y-3">
            <p className="text-slate-300 text-sm">
              No medicines matched &ldquo;{searchQuery}&rdquo;. Try searching &ldquo;Dolo&rdquo;,
              &ldquo;Insulin&rdquo;, &ldquo;Azithral&rdquo;, &ldquo;Inhaler&rdquo;, or reset filters.
            </p>
            <button
              onClick={() => {
                onSearchChange('')
                onSelectCategory('All')
                setColdChainOnly(false)
                setOtcOnly(false)
              }}
              className="px-4 py-2 rounded-xl bg-cyanAccent text-obsidian text-xs font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedMedicines.map((med) => {
                const discountPct = Math.round(((med.mrpInr - med.priceInr) / med.mrpInr) * 100)
                const qtyInCart = cart[med.id]?.quantity ?? 0

                return (
                  <article
                    key={med.id}
                    className="glass-panel glass-panel-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <MedicineImage
                        name={med.name}
                        salt={med.salt}
                        manufacturer={med.manufacturer}
                        dosage={med.dosage}
                        category={med.category}
                        dosageForm={med.dosageForm}
                        accent={med.accent}
                        coldChain={med.coldChain}
                        size="lg"
                      />

                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                          {med.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {med.coldChain && (
                            <span
                              title="2°C–8°C Cold-Chain"
                              className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-full bg-cyanAccent/15 text-cyanAccent border border-cyanAccent/35"
                            >
                              <ThermometerSnowflake className="w-3 h-3" />
                              2–8°C
                            </span>
                          )}
                          <span
                            className={`inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-full border ${
                              med.rxRequired
                                ? 'bg-amber-500/15 text-amber-300 border-amber-400/30'
                                : 'bg-mintAccent/15 text-mintAccent border-mintAccent/30'
                            }`}
                          >
                            {med.rxRequired && <ShieldAlert className="w-3 h-3" />}
                            {med.rxRequired ? 'Rx' : 'OTC'}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                          {med.name}
                        </h3>
                        <p className="text-xs font-mono text-cyanAccent/90 mt-0.5">{med.salt}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {med.manufacturer} • {med.dosage}
                        </p>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                        {med.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-xl font-bold text-white">
                            ₹{med.priceInr}
                          </span>
                          <span className="text-xs text-slate-500 line-through">₹{med.mrpInr}</span>
                          {discountPct > 0 && (
                            <span className="font-mono text-[10px] text-mintAccent font-semibold">
                              {discountPct}% OFF
                            </span>
                          )}
                        </div>
                        <div className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 mt-0.5">
                          <Clock className="w-3 h-3 text-cyanAccent" />
                          <span>Delivery in {med.etaMinutes} mins</span>
                        </div>
                      </div>

                      {qtyInCart === 0 ? (
                        <button
                          onClick={() => onAddToCart(med)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyanAccent/15 hover:bg-cyanAccent text-cyanAccent hover:text-obsidian border border-cyanAccent/40 text-xs font-bold transition-all"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 px-2 py-1.5 rounded-xl bg-cyanAccent text-obsidian font-bold text-xs">
                          <button
                            onClick={() => onDecrementCart(med.id)}
                            aria-label="Decrease quantity"
                            className="p-1 rounded-lg hover:bg-black/15"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono min-w-[18px] text-center">{qtyInCart}</span>
                          <button
                            onClick={() => onAddToCart(med)}
                            aria-label="Increase quantity"
                            className="p-1 rounded-lg hover:bg-black/15"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>

            {hasMore && (
              <div className="flex justify-center pt-4">
                <button
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl glass-panel hover:border-cyanAccent/50 text-sm font-semibold text-white transition-all"
                >
                  <ChevronDown className="w-4 h-4 text-cyanAccent" />
                  <span>
                    Load More Medicines ({displayedMedicines.length.toLocaleString()} /{' '}
                    {filteredMedicines.length.toLocaleString()})
                  </span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
