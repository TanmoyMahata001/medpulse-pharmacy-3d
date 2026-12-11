import { useState } from 'react'
import { Activity, Bot, MapPin, ShoppingCart, FileUp } from 'lucide-react'
import { PHARMACY_BRAND } from '../../data/medicineData'
import { INDIA_CITY_PRESETS, resolveIndiaPincode } from '../../data/indiaData'

interface NavbarProps {
  pincode: string
  onChangePincode: (pincode: string) => void
  cartCount: number
  onOpenCart: () => void
  onNavigate: (sectionId: string) => void
  onOpenBot: () => void
}

export function Navbar({
  pincode,
  onChangePincode,
  cartCount,
  onOpenCart,
  onNavigate,
  onOpenBot,
}: NavbarProps) {
  const [editingPin, setEditingPin] = useState(false)
  const [pinInput, setPinInput] = useState(pincode)
  const deliveryInfo = resolveIndiaPincode(pincode)

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'store', label: 'Medicines' },
    { id: 'network', label: 'India 3D Track' },
    { id: 'how-it-works', label: 'Upload Rx' },
    { id: 'support', label: '24/7 Care' },
  ]

  const savePincode = (e: React.FormEvent) => {
    e.preventDefault()
    const cleaned = pinInput.replace(/\D/g, '').slice(0, 6)
    if (cleaned.length === 6) {
      onChangePincode(cleaned)
    }
    setEditingPin(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4">
      <nav className="max-w-7xl mx-auto glass-panel rounded-2xl px-3.5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('hero')}
            className="flex items-center gap-2.5 text-left group"
          >
            <span className="w-8 h-8 rounded-lg bg-cyanAccent/15 border border-cyanAccent/40 flex items-center justify-center text-cyanAccent group-hover:scale-105 transition-transform">
              <Activity className="w-4 h-4" />
            </span>
            <div>
              <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white block leading-none">
                {PHARMACY_BRAND.name}
              </span>
              <span className="font-mono text-[10px] text-mintAccent tracking-wider uppercase">
                All-India • 19,000+ Pincodes
              </span>
            </div>
          </button>

          {/* Pan-India Pincode & City Selector */}
          <div className="relative">
            <button
              onClick={() => setEditingPin((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-slate-300 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-cyanAccent shrink-0" />
              <span className="hidden sm:inline truncate max-w-[160px]">
                <strong className="text-white">{deliveryInfo.city}</strong>{' '}
                <span className="font-mono text-cyanAccent">{deliveryInfo.pincode}</span>
              </span>
              <span className="sm:hidden font-mono text-white">{deliveryInfo.pincode}</span>
            </button>

            {editingPin && (
              <div className="absolute top-full left-0 mt-2 w-72 sm:w-80 glass-panel rounded-2xl p-3.5 space-y-3 border-cyanAccent/40 z-50">
                <form onSubmit={savePincode} className="space-y-2">
                  <div className="font-mono text-[10px] text-slate-400 uppercase">
                    Enter Any Indian Pincode (19,000+ Covered)
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      maxLength={6}
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder="e.g. 110001, 400001, 700001"
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-obsidian border border-white/15 text-xs font-mono text-white focus:border-cyanAccent focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-cyanAccent text-obsidian text-xs font-semibold"
                    >
                      Apply
                    </button>
                  </div>
                </form>

                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] text-slate-400 uppercase">
                    Quick Select Major Cities
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 max-h-44 overflow-y-auto" data-lenis-prevent>
                    {INDIA_CITY_PRESETS.map((preset) => (
                      <button
                        key={preset.pincode}
                        type="button"
                        onClick={() => {
                          setPinInput(preset.pincode)
                          onChangePincode(preset.pincode)
                          setEditingPin(false)
                        }}
                        className={`text-left px-2.5 py-1.5 rounded-lg border text-[11px] transition-colors ${
                          pincode === preset.pincode
                            ? 'bg-cyanAccent/15 border-cyanAccent text-cyanAccent'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="font-semibold truncate">{preset.city}</div>
                        <div className="font-mono text-[9px] text-slate-400">
                          {preset.pincode} • {preset.etaLabel}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-cyanAccent hover:bg-white/5 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('how-it-works')}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-medium transition-colors"
          >
            <FileUp className="w-3.5 h-3.5 text-mintAccent" />
            <span>Upload Rx</span>
          </button>

          <button
            onClick={onOpenBot}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyanAccent/15 hover:bg-cyanAccent/25 border border-cyanAccent/40 text-cyanAccent text-xs font-semibold transition-all"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>MedBot</span>
          </button>

          <button
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyanAccent to-mintAccent text-obsidian text-xs font-bold hover:brightness-110 transition-all"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-obsidian text-cyanAccent font-mono text-[10px] leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  )
}
