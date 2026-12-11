import { useRef } from 'react'
import { FileUp, FileCheck2, ShieldCheck, Plus } from 'lucide-react'
import { HOW_IT_WORKS_STEPS, MEDICINE_CATALOG, type MedicineItem } from '../../data/medicineData'

interface HowItWorksSectionProps {
  activeLayerId: string
  onSelectLayer: (layerId: string) => void
  rxFileName: string | null
  onUploadRx: (fileName: string) => void
  onAddToCart: (med: MedicineItem) => void
  onOpenCart: () => void
}

export function HowItWorksSection({
  activeLayerId,
  onSelectLayer,
  rxFileName,
  onUploadRx,
  onAddToCart,
  onOpenCart,
}: HowItWorksSectionProps) {
  const fileRef = useRef<HTMLInputElement>(null)
  const rxSampleMeds = MEDICINE_CATALOG.filter((m) => m.rxRequired).slice(0, 2)

  return (
    <section
      id="how-it-works"
      className="relative min-h-screen flex items-center py-24 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-indigoAccent/30">
            <ShieldCheck className="w-3.5 h-3.5 text-indigoAccent" />
            <span className="font-mono text-xs text-indigoAccent uppercase tracking-wider">
              Prescription Upload &amp; Safe Fulfillment
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
            How Your Prescription Reaches You in{' '}
            <span className="text-mintAccent">15 Minutes</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Upload your doctor&apos;s prescription below. Licensed pharmacists verify every order
            before sealing it into temperature-controlled delivery pods.
          </p>

          <div className="space-y-3 pt-1">
            {HOW_IT_WORKS_STEPS.map((step) => {
              const isActive = step.id === activeLayerId
              return (
                <button
                  key={step.id}
                  onClick={() => onSelectLayer(step.id)}
                  onMouseEnter={() => onSelectLayer(step.id)}
                  className={`w-full text-left glass-panel rounded-2xl p-4 transition-all ${
                    isActive
                      ? 'border-white/30 bg-white/10 translate-x-1'
                      : 'hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg shrink-0"
                      style={{
                        color: step.accent,
                        backgroundColor: `${step.accent}1a`,
                        border: `1px solid ${step.accent}44`,
                      }}
                    >
                      {step.step}
                    </span>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-semibold text-base text-white">
                          {step.title}
                        </h3>
                        <span className="font-mono text-[11px] text-slate-400">
                          • {step.subtitle}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {step.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {step.tags.map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Side Prescription Upload Card */}
        <div className="lg:col-span-6 flex flex-col items-end justify-end lg:min-h-[420px]">
          <div className="w-full sm:w-[400px] glass-panel rounded-3xl p-6 space-y-4 border-mintAccent/35">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-mintAccent/15 border border-mintAccent/40 flex items-center justify-center text-mintAccent shrink-0">
                {rxFileName ? (
                  <FileCheck2 className="w-5 h-5" />
                ) : (
                  <FileUp className="w-5 h-5" />
                )}
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">
                  Quick Prescription Upload
                </h3>
                <p className="text-xs text-slate-400">
                  JPG, PNG, or PDF • Verified by Licensed Pharmacists
                </p>
              </div>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) onUploadRx(file.name)
                e.target.value = ''
              }}
            />

            {rxFileName ? (
              <div className="bg-mintAccent/10 border border-mintAccent/40 rounded-2xl p-4 space-y-3">
                <div className="font-mono text-xs text-mintAccent">
                  ✓ Rx Ready: {rxFileName}
                </div>
                <p className="text-xs text-slate-300">
                  Matched prescribed medicines ready for 15-min hub dispatch:
                </p>
                <div className="space-y-2">
                  {rxSampleMeds.map((med) => (
                    <div
                      key={med.id}
                      className="flex items-center justify-between gap-2 bg-obsidian/70 rounded-xl p-2.5"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white truncate">{med.name}</div>
                        <div className="text-[10px] font-mono text-slate-400">₹{med.priceInr}</div>
                      </div>
                      <button
                        onClick={() => onAddToCart(med)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyanAccent text-obsidian text-[11px] font-bold shrink-0"
                      >
                        <Plus className="w-3 h-3" /> Add
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  onClick={onOpenCart}
                  className="w-full py-2.5 rounded-xl bg-mintAccent text-obsidian font-bold text-xs"
                >
                  Proceed to Express Checkout →
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={() => fileRef.current?.click()}
                  className="w-full border border-dashed border-cyanAccent/50 hover:border-cyanAccent rounded-2xl py-8 px-4 text-center space-y-2 bg-white/[0.02] hover:bg-cyanAccent/5 transition-colors"
                >
                  <FileUp className="w-7 h-7 text-cyanAccent mx-auto" />
                  <div className="text-sm font-semibold text-white">
                    Tap to Upload Doctor&apos;s Prescription
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Pharmacists call back within 2 minutes if clarification is needed
                  </div>
                </button>

                <button
                  onClick={() => onUploadRx('prescription_demo_rx.pdf')}
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300"
                >
                  Or Try Sample Prescription Demo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
