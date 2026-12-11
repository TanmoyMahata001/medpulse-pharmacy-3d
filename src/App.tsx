import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { SceneContainer } from './components/canvas/SceneContainer'
import { Navbar } from './components/layout/Navbar'
import { HeroSection } from './components/sections/HeroSection'
import {
  MedicineStoreSection,
  type CartEntry,
} from './components/sections/MedicineStoreSection'
import { DeliveryNetworkSection } from './components/sections/DeliveryNetworkSection'
import { HowItWorksSection } from './components/sections/HowItWorksSection'
import { SupportFooterSection } from './components/sections/SupportFooterSection'
import { CartDrawer } from './components/store/CartDrawer'
import { MedBotWidget } from './components/chatbot/MedBotWidget'
import {
  HOW_IT_WORKS_STEPS,
  INITIAL_ORDERS,
  PHARMACY_BRAND,
  type DeliveryOrder,
  type MedicineCategory,
  type MedicineItem,
} from './data/medicineData'
import { resolveIndiaPincode } from './data/indiaData'

export function App() {
  const scrollProgressRef = useRef(0)
  const lenisRef = useRef<Lenis | null>(null)

  const [pincode, setPincode] = useState(PHARMACY_BRAND.defaultPincode)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<MedicineCategory>('All')
  const [cart, setCart] = useState<Record<string, CartEntry>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [rxFileName, setRxFileName] = useState<string | null>(null)

  const [orders, setOrders] = useState<DeliveryOrder[]>(INITIAL_ORDERS)
  const [activeOrderId, setActiveOrderId] = useState(INITIAL_ORDERS[0].id)
  const [activeLayerId, setActiveLayerId] = useState(HOW_IT_WORKS_STEPS[0].id)
  const [botOpen, setBotOpen] = useState(false)
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null)
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    )

    const measureMaxScroll = () => {
      maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      )
      scrollProgressRef.current = window.scrollY / maxScroll
    }

    const updateProgress = () => {
      scrollProgressRef.current = window.scrollY / maxScroll
    }

    const resizeObserver = new ResizeObserver(measureMaxScroll)
    resizeObserver.observe(document.body)
    window.addEventListener('resize', measureMaxScroll, { passive: true })

    lenis.on('scroll', updateProgress)
    measureMaxScroll()

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      window.removeEventListener('resize', measureMaxScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const showToast = (msg: string) => {
    setToastMsg(msg)
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev))
    }, 2400)
  }

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleAddToCart = (medicine: MedicineItem) => {
    setCart((prev) => {
      const existing = prev[medicine.id]
      return {
        ...prev,
        [medicine.id]: {
          medicine,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      }
    })
    showToast(`Added ${medicine.name} to cart`)
  }

  const handleDecrementCart = (medId: string) => {
    setCart((prev) => {
      const existing = prev[medId]
      if (!existing) return prev
      if (existing.quantity <= 1) {
        const next = { ...prev }
        delete next[medId]
        return next
      }
      return {
        ...prev,
        [medId]: { ...existing, quantity: existing.quantity - 1 },
      }
    })
  }

  const handleRemoveFromCart = (medId: string) => {
    setCart((prev) => {
      const next = { ...prev }
      delete next[medId]
      return next
    })
  }

  const handlePlaceOrder = (details: {
    patientName: string
    phone: string
    address: string
    paymentMethod: 'UPI' | 'Card' | 'Cash on Delivery'
  }) => {
    const newId = `#MED-${Math.floor(3000 + Math.random() * 6500)}`
    const itemNames = Object.values(cart).map(
      (entry) => `${entry.medicine.name} ×${entry.quantity}`
    )
    const hasColdChain = Object.values(cart).some((e) => e.medicine.coldChain)
    const deliveryInfo = resolveIndiaPincode(pincode)

    const newOrder: DeliveryOrder = {
      id: newId,
      patientName: details.patientName,
      items: itemNames,
      status: hasColdChain ? 'Cold-Chain Verified' : 'Dispatched',
      etaMinutes: deliveryInfo.speedTier === '15-Min Metro Express' ? 15 : 25,
      temperatureC: hasColdChain ? 4.1 : 20.2,
      hubName: deliveryInfo.hubName,
      destinationName: `${details.address} (${deliveryInfo.city})`,
      courierId: 'DRN-IND-9',
      progress: 0.15,
      routeIndex: orders.length % 3,
      accent: '#00F0FF',
    }

    setOrders((prev) => [newOrder, ...prev])
    setActiveOrderId(newId)
    setCart({})
    return newId
  }

  const handleTrackInBot = (orderId: string) => {
    setActiveOrderId(orderId)
    setBotOpen(true)
    setQueuedPrompt(`Track ${orderId}`)
  }

  const handleFocusOrderFromBot = (orderId: string) => {
    setActiveOrderId(orderId)
    scrollToSection('network')
  }

  const cartCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="relative min-h-screen bg-[#05070B] text-slate-100 bg-hud-grid">
      {/* Persistent Three.js 3D Background */}
      <SceneContainer
        scrollProgressRef={scrollProgressRef}
        orders={orders}
        activeOrderId={activeOrderId}
        activeLayerId={activeLayerId}
      />

      {/* Top Navigation with Pincode, Search Links & Cart */}
      <Navbar
        pincode={pincode}
        onChangePincode={(pin) => {
          setPincode(pin)
          showToast(`Delivery location updated to ${pin}`)
        }}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onNavigate={scrollToSection}
        onOpenBot={() => setBotOpen(true)}
      />

      {/* Main Public E-Pharmacy Flow */}
      <main className="relative z-10">
        <HeroSection
          pincode={pincode}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectCategory={setSelectedCategory}
          onAddToCart={handleAddToCart}
          onGoToStore={() => scrollToSection('store')}
          onGoToUploadRx={() => scrollToSection('how-it-works')}
        />

        <MedicineStoreSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          cart={cart}
          onAddToCart={handleAddToCart}
          onDecrementCart={handleDecrementCart}
          onOpenCart={() => setCartOpen(true)}
        />

        <DeliveryNetworkSection
          orders={orders}
          activeOrderId={activeOrderId}
          onSelectOrder={setActiveOrderId}
          onTrackInBot={handleTrackInBot}
        />

        <HowItWorksSection
          activeLayerId={activeLayerId}
          onSelectLayer={setActiveLayerId}
          rxFileName={rxFileName}
          onUploadRx={(file) => {
            setRxFileName(file)
            showToast(`Prescription uploaded: ${file}`)
          }}
          onAddToCart={handleAddToCart}
          onOpenCart={() => setCartOpen(true)}
        />

        <SupportFooterSection onOpenBot={() => setBotOpen(true)} />
      </main>

      <footer className="relative z-10 border-t border-white/10 py-6 px-4 text-center text-xs font-mono text-slate-500">
        © {new Date().getFullYear()} {PHARMACY_BRAND.name} • {PHARMACY_BRAND.licenseNo} • Express
        15-Minute Medicine Delivery
      </footer>

      {/* Toast Feedback */}
      {toastMsg && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full glass-panel border-mintAccent/50 text-xs font-mono text-mintAccent shadow-xl">
          {toastMsg}
        </div>
      )}

      {/* Slide-Over Cart & Express Checkout */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        pincode={pincode}
        cart={cart}
        rxFileName={rxFileName}
        onUploadRx={setRxFileName}
        onAddToCart={handleAddToCart}
        onDecrementCart={handleDecrementCart}
        onRemoveFromCart={handleRemoveFromCart}
        onPlaceOrder={handlePlaceOrder}
        onTrackCreatedOrder={(orderId) => {
          setCartOpen(false)
          setActiveOrderId(orderId)
          scrollToSection('network')
        }}
      />

      {/* Floating MedBot Pharmacy Assistant */}
      <MedBotWidget
        isOpen={botOpen}
        onToggle={setBotOpen}
        orders={orders}
        onFocusOrder={handleFocusOrderFromBot}
        onAddToCart={handleAddToCart}
        onUploadRx={(file) => {
          setRxFileName(file)
          showToast(`Prescription attached: ${file}`)
        }}
        queuedPrompt={queuedPrompt}
        onClearQueuedPrompt={() => setQueuedPrompt(null)}
      />
    </div>
  )
}

export default App
