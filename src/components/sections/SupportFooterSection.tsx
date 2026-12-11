import { useState } from 'react'
import { PhoneCall, Mail, ShieldCheck, Send, CheckCircle, Bot } from 'lucide-react'
import { PHARMACY_BRAND } from '../../data/medicineData'

interface SupportFooterSectionProps {
  onOpenBot: () => void
}

export function SupportFooterSection({ onOpenBot }: SupportFooterSectionProps) {
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    setSubmitted(true)
  }

  return (
    <section
      id="support"
      className="relative min-h-[82vh] flex items-center py-24 px-4 sm:px-8"
    >
      <div className="max-w-5xl mx-auto w-full glass-panel rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mintAccent/15 border border-mintAccent/40 text-mintAccent font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-mintAccent animate-pulse" />
            24/7 Registered Pharmacist Desk
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
            Need Help Finding a <span className="text-cyanAccent">Medicine or Substitute?</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Request an instant pharmacist callback for urgent prescriptions, cold-chain insulin
            availability, or bulk wellness orders.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={`tel:${PHARMACY_BRAND.supportPhone}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-mintAccent" />
              <span>{PHARMACY_BRAND.supportPhone}</span>
            </a>
            <a
              href={`mailto:${PHARMACY_BRAND.supportEmail}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition-colors"
            >
              <Mail className="w-4 h-4 text-cyanAccent" />
              <span>{PHARMACY_BRAND.supportEmail}</span>
            </a>
          </div>

          <div className="inline-flex items-center gap-2 text-[11px] font-mono text-slate-400">
            <ShieldCheck className="w-4 h-4 text-mintAccent" />
            <span>Licensed Retail Pharmacy • {PHARMACY_BRAND.licenseNo}</span>
          </div>

          <div>
            <button
              onClick={onOpenBot}
              className="inline-flex items-center gap-2 text-xs font-mono text-cyanAccent hover:underline"
            >
              <Bot className="w-4 h-4" />
              <span>Or chat instantly with MedBot Pharmacy AI →</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          {submitted ? (
            <div className="bg-white/5 border border-mintAccent/40 rounded-2xl p-6 text-center space-y-3">
              <CheckCircle className="w-10 h-10 text-mintAccent mx-auto" />
              <h3 className="font-display text-xl font-bold text-white">Callback Requested!</h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Thank you {name}. Our on-duty pharmacist will call {phone} within 5 minutes.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false)
                  setName('')
                  setPhone('')
                  setQuery('')
                }}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white"
              >
                New Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-slate-400 mb-1.5">Patient Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Kapoor"
                  className="w-full px-4 py-3 rounded-xl bg-obsidian/80 border border-white/10 focus:border-cyanAccent focus:outline-none text-sm text-white placeholder:text-slate-500"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-slate-400 mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-4 py-3 rounded-xl bg-obsidian/80 border border-white/10 focus:border-cyanAccent focus:outline-none text-sm text-white placeholder:text-slate-500"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-slate-400 mb-1.5">
                  Medicine Name or Question
                </label>
                <textarea
                  rows={3}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Need urgent insulin pen, BP medicine substitute, or delivery help..."
                  className="w-full px-4 py-3 rounded-xl bg-obsidian/80 border border-white/10 focus:border-cyanAccent focus:outline-none text-sm text-white placeholder:text-slate-500 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-cyanAccent text-obsidian font-semibold text-sm hover:brightness-110 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Request Pharmacist Callback</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
