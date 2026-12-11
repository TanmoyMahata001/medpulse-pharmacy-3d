import {
  MEDICINE_CATALOG,
  PHARMACY_BRAND,
  type DeliveryOrder,
  type MedicineItem,
} from '../../data/medicineData'

export interface ChatMessage {
  id: string
  sender: 'bot' | 'user'
  text: string
  timestamp: string
  orderCard?: DeliveryOrder
  medicines?: MedicineItem[]
  rxCard?: {
    fileName: string
    verifiedItems: string[]
    etaMinutes: number
  }
  quickReplies?: string[]
  disclaimer?: string
}

export interface BotResponsePayload {
  message: ChatMessage
  focusOrderId?: string
}

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `Welcome to ${PHARMACY_BRAND.name}! Search any medicine (e.g. "Dolo", "Insulin", "fever", "acidity"), add items directly to your cart, upload a prescription, or track an active 3D delivery.`,
      timestamp: nowTime(),
      quickReplies: [
        'Find Dolo 650',
        'Find Insulin',
        'Fever & Pain Meds',
        'Track #MED-2049',
      ],
    },
  ]
}

export function generateRxScanResponse(fileName: string): BotResponsePayload {
  return {
    message: {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text: `Prescription "${fileName}" received! Our pharmacist verification queue has matched your prescribed items below:`,
      timestamp: nowTime(),
      rxCard: {
        fileName,
        verifiedItems: ['Lantus SoloStar 100 IU/mL Pen (2°C–8°C)', 'Atorva 10mg Tablet'],
        etaMinutes: 15,
      },
      medicines: MEDICINE_CATALOG.filter((m) => m.rxRequired).slice(0, 2),
      quickReplies: ['Track #MED-2049', 'Delivery Charges?', 'Talk to Pharmacist'],
      disclaimer:
        'Prescriptions are verified by a licensed pharmacist before final dispatch.',
    },
  }
}

export function generateBotResponse(
  rawInput: string,
  orders: DeliveryOrder[]
): BotResponsePayload {
  const input = rawInput.trim()
  const lower = input.toLowerCase()

  // 1. Order tracking by ID or general tracking query
  const matchedOrder = orders.find(
    (order) =>
      lower.includes(order.id.toLowerCase()) ||
      lower.includes(order.id.replace('#', '').toLowerCase())
  )

  if (matchedOrder) {
    return {
      focusOrderId: matchedOrder.id,
      message: {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `Live dispatch status for ${matchedOrder.id} (${matchedOrder.status}). Highlighted on the 3D delivery map!`,
        timestamp: nowTime(),
        orderCard: matchedOrder,
        quickReplies: ['Track #MED-8812', 'Find Dolo 650', 'Upload Prescription'],
      },
    }
  }

  if (lower.includes('track') || lower.includes('order') || lower.includes('status')) {
    const latestOrder = orders[0]
    return {
      focusOrderId: latestOrder.id,
      message: {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `Showing latest active delivery (${latestOrder.id}). Enter any Order ID like #MED-2049 or #MED-8812 to track it.`,
        timestamp: nowTime(),
        orderCard: latestOrder,
        quickReplies: ['Track #MED-8812', 'Track #MED-5104', 'Find Insulin'],
      },
    }
  }

  // 2. Prescription upload prompt
  if (lower.includes('rx') || lower.includes('prescription') || lower.includes('upload')) {
    return generateRxScanResponse('patient_rx_upload.pdf')
  }

  // 3. Customer FAQ (delivery, pan-india, payment, pharmacist, returns)
  if (
    lower.includes('india') ||
    lower.includes('delhi') ||
    lower.includes('mumbai') ||
    lower.includes('kolkata') ||
    lower.includes('chennai') ||
    lower.includes('hyderabad') ||
    lower.includes('patna') ||
    lower.includes('pincode') ||
    lower.includes('charge') ||
    lower.includes('free') ||
    lower.includes('time') ||
    lower.includes('fast') ||
    lower.includes('payment') ||
    lower.includes('cod') ||
    lower.includes('upi')
  ) {
    return {
      message: {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `We deliver ALL OVER INDIA across 19,000+ pincodes (all 28 states & 8 UTs)! Metro cities (Delhi NCR, Mumbai, Bengaluru, Kolkata, Chennai, Hyderabad) get 15–20 min express dispatch; all other pincodes get Same-Day / 24h delivery. FREE delivery, UPI, Cards & COD accepted.`,
        timestamp: nowTime(),
        quickReplies: ['Find Dolo 650', 'Find Insulin', 'Track #MED-2049'],
      },
    }
  }

  if (lower.includes('pharmacist') || lower.includes('doctor') || lower.includes('support')) {
    return {
      message: {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `Our 24/7 Registered Pharmacist Desk is available at ${PHARMACY_BRAND.supportPhone} or ${PHARMACY_BRAND.supportEmail}. You can also request a 5-minute callback in the Support section below.`,
        timestamp: nowTime(),
        quickReplies: ['Find Insulin', 'Upload Prescription', 'Track #MED-2049'],
      },
    }
  }

  // 4. Medicine / symptom / salt search across full catalog
  const stopWords = new Set(['find', 'search', 'need', 'want', 'give', 'me', 'for', 'meds', 'medicine', 'tablet', 'order'])
  const tokens = lower
    .split(/[\s,]+/)
    .map((t) => t.replace(/[^a-z0-9-]/g, ''))
    .filter((t) => t.length >= 2 && !stopWords.has(t))

  if (tokens.length > 0 || lower.includes('medicine') || lower.includes('meds')) {
    const matches =
      tokens.length === 0
        ? MEDICINE_CATALOG.slice(0, 4)
        : MEDICINE_CATALOG.filter((med) =>
            tokens.every((tok) => med.searchIndex.includes(tok))
          )

    if (matches.length > 0) {
      return {
        message: {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `Found ${matches.length.toLocaleString()} matching medicine(s) in our 1,000+ catalog — tap "+ Add" to order:`,
          timestamp: nowTime(),
          medicines: matches.slice(0, 4),
          quickReplies: ['Find Acidity Meds', 'Find Cold & Cough', 'Track #MED-2049'],
          disclaimer:
            'Always follow your doctor’s prescription. OTC info is for general guidance only.',
        },
      }
    }
  }

  // 5. Friendly greeting / fallback
  return {
    message: {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text: `Namaste! Tell me the medicine name or symptom (like "Dolo", "acidity", "cough", "diabetes", "vitamin") to order immediately, or track an active delivery.`,
      timestamp: nowTime(),
      quickReplies: [
        'Find Dolo 650',
        'Find Insulin',
        'Fever & Pain Meds',
        'Track #MED-2049',
      ],
    },
  }
}
