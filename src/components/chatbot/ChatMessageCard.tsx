import {
  Thermometer,
  Clock,
  MapPin,
  ShieldCheck,
  FileCheck2,
  Plus,
} from 'lucide-react'
import type { ChatMessage } from './chatEngine'
import type { MedicineItem } from '../../data/medicineData'
import { MedicineImage } from '../store/MedicineImage'

interface ChatMessageCardProps {
  message: ChatMessage
  onQuickReply: (text: string) => void
  onFocusOrder: (orderId: string) => void
  onAddToCart: (med: MedicineItem) => void
}

export function ChatMessageCard({
  message,
  onQuickReply,
  onFocusOrder,
  onAddToCart,
}: ChatMessageCardProps) {
  const isBot = message.sender === 'bot'

  return (
    <div className={`flex flex-col ${isBot ? 'items-start' : 'items-end'} space-y-2`}>
      <div
        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
          isBot
            ? 'bg-white/10 text-slate-100 rounded-tl-sm border border-white/10'
            : 'bg-cyanAccent text-obsidian font-medium rounded-tr-sm'
        }`}
      >
        <p>{message.text}</p>
        <span
          className={`block text-[10px] mt-1 font-mono ${
            isBot ? 'text-slate-400' : 'text-obsidian/70'
          }`}
        >
          {message.timestamp}
        </span>
      </div>

      {/* Order Tracking Card */}
      {message.orderCard && (
        <div className="w-[92%] glass-panel rounded-xl p-3.5 space-y-2.5 border-cyanAccent/35">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-white">
              {message.orderCard.id}
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-mintAccent/20 text-mintAccent border border-mintAccent/40">
              {message.orderCard.status}
            </span>
          </div>
          <div className="text-[11px] text-slate-300">
            {message.orderCard.items.join(' • ')}
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-[10px] font-mono text-slate-300 pt-1">
            <div className="bg-white/5 rounded-lg p-1.5 flex items-center gap-1">
              <Clock className="w-3 h-3 text-cyanAccent shrink-0" />
              <span>
                {message.orderCard.etaMinutes > 0
                  ? `${message.orderCard.etaMinutes}m`
                  : 'Delivered'}
              </span>
            </div>
            <div className="bg-white/5 rounded-lg p-1.5 flex items-center gap-1">
              <Thermometer className="w-3 h-3 text-mintAccent shrink-0" />
              <span>{message.orderCard.temperatureC}°C</span>
            </div>
            <div className="bg-white/5 rounded-lg p-1.5 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-indigoAccent shrink-0" />
              <span>{message.orderCard.courierId}</span>
            </div>
          </div>
          <button
            onClick={() => onFocusOrder(message.orderCard!.id)}
            className="w-full py-1.5 rounded-lg bg-cyanAccent/15 hover:bg-cyanAccent/25 text-cyanAccent font-mono text-[11px] transition-colors"
          >
            Track Live on 3D Map →
          </button>
        </div>
      )}

      {/* Medicine Catalog Cards with Direct Add-to-Cart */}
      {message.medicines && (
        <div className="w-[92%] space-y-2">
          {message.medicines.map((med) => (
            <div
              key={med.id}
              className="glass-panel rounded-xl p-3 space-y-2 border-white/15"
            >
              <div className="flex items-center justify-between gap-2.5">
                <MedicineImage
                  name={med.name}
                  category={med.category}
                  dosageForm={med.dosageForm}
                  accent={med.accent}
                  coldChain={med.coldChain}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-white truncate">{med.name}</div>
                  <div className="text-[10px] font-mono text-slate-400 truncate">
                    {med.salt} • ₹{med.priceInr}
                  </div>
                </div>
                <button
                  onClick={() => onAddToCart(med)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyanAccent text-obsidian text-[11px] font-bold shrink-0 hover:brightness-110"
                >
                  <Plus className="w-3 h-3" /> Add
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-mintAccent/15 text-mintAccent">
                  {med.etaMinutes}m ETA
                </span>
                {med.coldChain && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyanAccent/15 text-cyanAccent">
                    2°C–8°C Cold-Chain
                  </span>
                )}
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-300">
                  {med.rxRequired ? 'Rx Required' : 'OTC'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Prescription Verification Card */}
      {message.rxCard && (
        <div className="w-[92%] glass-panel rounded-xl p-3.5 space-y-2 border-mintAccent/40">
          <div className="flex items-center gap-2 text-mintAccent text-xs font-semibold">
            <FileCheck2 className="w-4 h-4" />
            <span>Rx Queued • {message.rxCard.fileName}</span>
          </div>
          <ul className="space-y-1 text-[11px] text-slate-300">
            {message.rxCard.verifiedItems.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3 text-mintAccent shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="font-mono text-[10px] text-cyanAccent">
            Express Hub Dispatch: {message.rxCard.etaMinutes} mins
          </div>
        </div>
      )}

      {message.disclaimer && (
        <div className="max-w-[90%] text-[10px] text-slate-400 italic px-1">
          {message.disclaimer}
        </div>
      )}

      {message.quickReplies && message.quickReplies.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1 max-w-[95%]">
          {message.quickReplies.map((chip) => (
            <button
              key={chip}
              onClick={() => onQuickReply(chip)}
              className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-cyanAccent/20 border border-white/15 hover:border-cyanAccent/40 text-[11px] text-slate-200 hover:text-cyanAccent transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
