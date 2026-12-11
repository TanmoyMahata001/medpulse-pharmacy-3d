import { useState } from 'react'
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShieldAlert,
  FileCheck2,
  CheckCircle2,
  MapPin,
  ShoppingBag,
} from 'lucide-react'
import type { CartEntry } from '../sections/MedicineStoreSection'
import type { MedicineItem } from '../../data/medicineData'
import { resolveIndiaPincode } from '../../data/indiaData'
import { MedicineImage } from './MedicineImage'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  pincode: string
  cart: Record<string, CartEntry>
  rxFileName: string | null
  onUploadRx: (fileName: string) => void
  onAddToCart: (med: MedicineItem) => void
  onDecrementCart: (medId: string) => void
  onRemoveFromCart: (medId: string) => void
  onPlaceOrder: (details: {
    patientName: string
    phone: string
    address: string
    paymentMethod: 'UPI' | 'Card' | 'Cash on Delivery'
  }) => string
  onTrackCreatedOrder: (orderId: string) => void
}

export function CartDrawer({
  isOpen,
  onClose,
  pincode,
  cart,
  rxFileName,
  onUploadRx,
  onAddToCart,
  onDecrementCart,
  onRemoveFromCart,
  onPlaceOrder,
  onTrackCreatedOrder,
}: CartDrawerProps) {
  const [patientName, setPatientName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'Cash on Delivery'>('UPI')
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null)

  if (!isOpen) return null

  const deliveryInfo = resolveIndiaPincode(pincode)
  const entries = Object.values(cart)
  const subtotal = entries.reduce((sum, e) => sum + e.medicine.priceInr * e.quantity, 0)
  const mrpTotal = entries.reduce((sum, e) => sum + e.medicine.mrpInr * e.quantity, 0)
  const savings = mrpTotal - subtotal
  const needsRx = entries.some((e) => e.medicine.rxRequired)

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()
    if (entries.length === 0) return
    const newId = onPlaceOrder({
      patientName: patientName.trim() || 'Guest Customer',
      phone: phone.trim() || '+91 98XXXXXX10',
      address: address.trim() || `Pincode ${pincode}`,
      paymentMethod,
    })
    setPlacedOrderId(newId)
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm">
      <div
        data-lenis-prevent
        className="w-full max-w-md h-full glass-panel border-l border-white/15 flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-cyanAccent" />
            <div>
              <h2 className="font-display font-bold text-base text-white">Your Medicine Cart</h2>
              <p className="font-mono text-[10px] text-mintAccent">
                {deliveryInfo.etaLabel} delivery to {deliveryInfo.city} ({deliveryInfo.pincode})
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setPlacedOrderId(null)
              onClose()
            }}
            aria-label="Close Cart"
            className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {placedOrderId ? (
            <div className="glass-panel rounded-2xl p-6 text-center space-y-4 border-mintAccent/40 my-6">
              <CheckCircle2 className="w-12 h-12 text-mintAccent mx-auto" />
              <div className="space-y-1">
                <div className="font-mono text-xs text-mintAccent uppercase">
                  Order Confirmed &amp; Dispatched
                </div>
                <h3 className="font-display text-2xl font-bold text-white">{placedOrderId}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Our nearest pharmacy hub has verified your items and assigned an express courier
                  corridor.
                </p>
              </div>
              <button
                onClick={() => {
                  const id = placedOrderId
                  setPlacedOrderId(null)
                  onTrackCreatedOrder(id)
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyanAccent to-mintAccent text-obsidian font-display font-bold text-sm"
              >
                Track {placedOrderId} Live on 3D Map →
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-sm text-slate-400">Your medicine cart is empty.</p>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-cyanAccent/15 border border-cyanAccent/40 text-cyanAccent text-xs font-semibold"
              >
                Browse Medicines
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-3">
                {entries.map(({ medicine, quantity }) => (
                  <div
                    key={medicine.id}
                    className="bg-white/5 border border-white/10 rounded-2xl p-3.5 flex items-center justify-between gap-3"
                  >
                    <MedicineImage
                      name={medicine.name}
                      category={medicine.category}
                      dosageForm={medicine.dosageForm}
                      accent={medicine.accent}
                      coldChain={medicine.coldChain}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-white truncate">
                        {medicine.name}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        ₹{medicine.priceInr} × {quantity} ={' '}
                        <span className="text-cyanAccent">₹{medicine.priceInr * quantity}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center gap-1.5 bg-obsidian border border-white/15 rounded-lg px-1.5 py-1 text-xs">
                        <button
                          onClick={() => onDecrementCart(medicine.id)}
                          className="p-0.5 text-slate-300 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono w-4 text-center">{quantity}</span>
                        <button
                          onClick={() => onAddToCart(medicine)}
                          className="p-0.5 text-slate-300 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemoveFromCart(medicine.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Rx Check Notice */}
              {needsRx && (
                <div
                  className={`rounded-2xl p-3.5 border text-xs space-y-2 ${
                    rxFileName
                      ? 'bg-mintAccent/10 border-mintAccent/40 text-mintAccent'
                      : 'bg-amber-500/10 border-amber-400/40 text-amber-200'
                  }`}
                >
                  {rxFileName ? (
                    <div className="flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4 shrink-0" />
                      <span>Prescription attached: {rxFileName}</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 font-semibold">
                        <ShieldAlert className="w-4 h-4 shrink-0" />
                        <span>Prescription (Rx) required for one or more items</span>
                      </div>
                      <label className="inline-block cursor-pointer px-3 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-amber-100 font-semibold">
                        Attach Rx Photo / PDF
                        <input
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0]
                            if (f) onUploadRx(f.name)
                          }}
                        />
                      </label>
                    </>
                  )}
                </div>
              )}

              {/* Bill Summary */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Item Total</span>
                  <span className="font-mono">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-mintAccent">
                  <span>Total MRP Savings</span>
                  <span className="font-mono">-₹{savings}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Express 15-Min Delivery</span>
                  <span className="font-mono text-mintAccent">FREE</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/10">
                  <span>To Pay</span>
                  <span className="font-mono text-cyanAccent">₹{subtotal}</span>
                </div>
              </div>

              {/* Delivery Details Form */}
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3">
                <div className="font-mono text-[11px] text-slate-400 uppercase flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyanAccent" />
                  <span>Delivery Details</span>
                </div>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Patient / Receiver Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-white/10 focus:border-cyanAccent focus:outline-none text-xs text-white"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile Number (+91)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-white/10 focus:border-cyanAccent focus:outline-none text-xs text-white"
                />
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={`House / Flat No., Street, Landmark (${pincode})`}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-white/10 focus:border-cyanAccent focus:outline-none text-xs text-white resize-none"
                />
                <div className="grid grid-cols-3 gap-2">
                  {(['UPI', 'Card', 'Cash on Delivery'] as const).map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      onClick={() => setPaymentMethod(mode)}
                      className={`py-2 px-2 rounded-xl border text-[11px] font-medium transition-colors ${
                        paymentMethod === mode
                          ? 'bg-cyanAccent/20 border-cyanAccent text-cyanAccent'
                          : 'bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer CTA */}
        {!placedOrderId && entries.length > 0 && (
          <div className="p-4 border-t border-white/10 bg-obsidian/70">
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyanAccent to-mintAccent text-obsidian font-display font-bold text-sm hover:brightness-110 transition-all"
            >
              Place Express Order • ₹{subtotal}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
