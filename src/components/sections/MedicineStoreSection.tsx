import { useMemo, useState } from 'react'
import {
  Search,
  Plus,
  Minus,
  ThermometerSnowflake,
  ShieldAlert,
  Clock,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import {
  MEDICINE_CATALOG,
  MEDICINE_CATEGORIES,
  type MedicineCategory,
  type MedicineItem,
} from '../../data/medicineData'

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

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return MEDICINE_CATALOG.filter((med) => {
      if (selectedCategory !== 'All' && med.category !== selectedCategory) return false
      if (coldChainOnly && !med.coldChain) return false
      if (otcOnly && med.rxRequired) return false
      if (!q) return true
      return (
        med.name.toLowerCase().includes(q) ||
        med.salt.toLowerCase().includes(q) ||
        med.manufacturer.toLowerCase().includes(q) ||
        med.category.toLowerCase().includes(q) ||
        med.symptoms.some((s) => s.includes(q))
      )
    })
  }, [searchQuery, selectedCategory, coldChainOnly, otcOnly])

  const totalCartItems = Object.values(cart).reduce((sum, entry) => sum + entry.quantity, 0)

  return (
    <section id="store" className="relative min-h-screen py-24 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header & Search Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-cyanAccent/30">
              <Sparkles className="w-3.5 h-3.5 text-cyanAccent" />
              <span className="font-mono text-xs text-cyanAccent uppercase tracking-wider">
                Online Pharmacy Storefront
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Search &amp; Order Genuine Medicines
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Browse verified tablets, syrups, insulin cold-chain pens, and daily supplements with
              express 15-minute hub dispatch.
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
                placeholder="Search by medicine name, salt (e.g. Paracetamol), or symptom (e.g. fever, acidity)..."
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

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 pt-1">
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
        </div>

        {/* Medicine Cards Grid */}
        {filteredMedicines.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center space-y-3">
            <p className="text-slate-300 text-sm">
              No medicines matched &ldquo;{searchQuery}&rdquo;. Try searching &ldquo;Dolo&rdquo;,
              &ldquo;Insulin&rdquo;, &ldquo;Vitamin&rdquo;, or reset filters.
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMedicines.map((med) => {
              const discountPct = Math.round(((med.mrpInr - med.priceInr) / med.mrpInr) * 100)
              const qtyInCart = cart[med.id]?.quantity ?? 0

              return (
                <article
                  key={med.id}
                  className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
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
                      <h3 className="font-display text-lg font-bold text-white leading-snug">
                        {med.name}
                      </h3>
                      <p className="text-xs font-mono text-cyanAccent/90 mt-0.5">{med.salt}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {med.manufacturer} • {med.dosage}
                      </p>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">{med.description}</p>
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
        )}
      </div>
    </section>
  )
}
