import { useState } from 'react'
import { Navigation, Thermometer, Clock, MapPin, Bot, Search } from 'lucide-react'
import type { DeliveryOrder } from '../../data/medicineData'

interface DeliveryNetworkSectionProps {
  orders: DeliveryOrder[]
  activeOrderId: string
  onSelectOrder: (orderId: string) => void
  onTrackInBot: (orderId: string) => void
}

export function DeliveryNetworkSection({
  orders,
  activeOrderId,
  onSelectOrder,
  onTrackInBot,
}: DeliveryNetworkSectionProps) {
  const [orderLookup, setOrderLookup] = useState('')
  const activeOrder = orders.find((order) => order.id === activeOrderId) ?? orders[0]

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault()
    const cleaned = orderLookup.trim().toLowerCase()
    if (!cleaned) return
    const found = orders.find(
      (o) =>
        o.id.toLowerCase().includes(cleaned) ||
        o.id.replace('#', '').toLowerCase().includes(cleaned)
    )
    if (found) {
      onSelectOrder(found.id)
      setOrderLookup('')
    }
  }

  return (
    <section
      id="network"
      className="relative min-h-screen flex items-center py-24 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-mintAccent/30">
            <Navigation className="w-3.5 h-3.5 text-mintAccent" />
            <span className="font-mono text-xs text-mintAccent uppercase tracking-wider">
              Pan-India 3D Express Network
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
            All-India Medicine Tracking{' '}
            <span className="text-cyanAccent">From Hub to Doorstep</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Active dispatch hubs across Delhi NCR, Mumbai, Kolkata, Bengaluru, Hyderabad, Chennai,
            and 19,000+ Indian pincodes with live 2°C–8°C cold-chain telemetry.
          </p>

          {/* Order ID Quick Search */}
          <form onSubmit={handleLookup} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={orderLookup}
                onChange={(e) => setOrderLookup(e.target.value)}
                placeholder="Enter Order ID (e.g. #MED-2049)"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl glass-panel text-xs font-mono text-white placeholder:text-slate-500 focus:border-cyanAccent focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-cyanAccent text-obsidian font-semibold text-xs hover:brightness-110"
            >
              Track
            </button>
          </form>

          <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1" data-lenis-prevent>
            {orders.map((order) => {
              const isSelected = order.id === activeOrder.id
              return (
                <button
                  key={order.id}
                  onClick={() => onSelectOrder(order.id)}
                  className={`w-full text-left glass-panel rounded-2xl p-4 transition-all ${
                    isSelected
                      ? 'border-cyanAccent/60 bg-cyanAccent/10 shadow-[0_0_24px_rgba(0,240,255,0.12)]'
                      : 'hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-white">{order.id}</span>
                    <span
                      className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border"
                      style={{
                        color: order.accent,
                        borderColor: `${order.accent}55`,
                        backgroundColor: `${order.accent}18`,
                      }}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1.5 truncate">
                    {order.items.join(' • ')}
                  </div>
                  <div className="flex items-center gap-4 mt-2.5 text-[11px] font-mono text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-cyanAccent" />
                      {order.etaMinutes > 0 ? `${order.etaMinutes}m ETA` : 'Delivered'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Thermometer className="w-3 h-3 text-mintAccent" />
                      {order.temperatureC}°C
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-indigoAccent" />
                      {order.courierId}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-end lg:items-end min-h-[300px]">
          <div className="glass-panel rounded-2xl p-5 w-full sm:w-96 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <div className="font-mono text-[11px] text-slate-400">LIVE DISPATCH STATUS</div>
                <div className="font-display font-bold text-lg text-white">
                  {activeOrder.id} — {activeOrder.courierId}
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-mintAccent animate-ping" />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-white/5 rounded-xl p-3">
                <div className="text-slate-400">Pharmacy Hub</div>
                <div className="text-white font-medium mt-0.5">{activeOrder.hubName}</div>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <div className="text-slate-400">Delivery Zone</div>
                <div className="text-white font-medium mt-0.5">{activeOrder.destinationName}</div>
              </div>
            </div>

            <button
              onClick={() => onTrackInBot(activeOrder.id)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-cyanAccent/15 hover:bg-cyanAccent/25 border border-cyanAccent/40 text-cyanAccent text-xs font-semibold transition-all"
            >
              <Bot className="w-4 h-4" />
              <span>Ask MedBot About {activeOrder.id}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
