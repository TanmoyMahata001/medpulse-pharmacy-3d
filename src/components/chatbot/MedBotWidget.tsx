import { useEffect, useRef, useState } from 'react'
import { Bot, X, Send, Paperclip, Sparkles } from 'lucide-react'
import {
  createInitialMessages,
  generateBotResponse,
  generateRxScanResponse,
  type ChatMessage,
} from './chatEngine'
import { ChatMessageCard } from './ChatMessageCard'
import type { DeliveryOrder, MedicineItem } from '../../data/medicineData'

interface MedBotWidgetProps {
  isOpen: boolean
  onToggle: (open: boolean) => void
  orders: DeliveryOrder[]
  onFocusOrder: (orderId: string) => void
  onAddToCart: (med: MedicineItem) => void
  onUploadRx: (fileName: string) => void
  queuedPrompt: string | null
  onClearQueuedPrompt: () => void
}

export function MedBotWidget({
  isOpen,
  onToggle,
  orders,
  onFocusOrder,
  onAddToCart,
  onUploadRx,
  queuedPrompt,
  onClearQueuedPrompt,
}: MedBotWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => createInitialMessages())
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping, isOpen])

  const dispatchUserMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    window.setTimeout(() => {
      const payload = generateBotResponse(trimmed, orders)
      setMessages((prev) => [...prev, payload.message])
      setIsTyping(false)
      if (payload.focusOrderId) {
        onFocusOrder(payload.focusOrderId)
      }
    }, 300)
  }

  useEffect(() => {
    if (queuedPrompt && isOpen) {
      dispatchUserMessage(queuedPrompt)
      onClearQueuedPrompt()
    }
  }, [queuedPrompt, isOpen])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    onUploadRx(file.name)

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: `Uploaded prescription: ${file.name}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages((prev) => [...prev, userMsg])
    setIsTyping(true)

    window.setTimeout(() => {
      const payload = generateRxScanResponse(file.name)
      setMessages((prev) => [...prev, payload.message])
      setIsTyping(false)
    }, 400)

    e.target.value = ''
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] h-[530px] max-h-[78vh] glass-panel rounded-3xl flex flex-col overflow-hidden border-cyanAccent/35 shadow-[0_25px_70px_rgba(0,0,0,0.75)]">
          <div className="px-4 py-3.5 bg-white/5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-cyanAccent/15 border border-cyanAccent/40 flex items-center justify-center text-cyanAccent">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-bold text-sm text-white">MedBot AI</span>
                  <span className="w-2 h-2 rounded-full bg-mintAccent animate-pulse" />
                </div>
                <span className="font-mono text-[10px] text-slate-400">
                  Order Medicines • Rx Upload • Track 3D
                </span>
              </div>
            </div>

            <button
              onClick={() => onToggle(false)}
              aria-label="Close MedBot"
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <ChatMessageCard
                key={msg.id}
                message={msg}
                onQuickReply={dispatchUserMessage}
                onFocusOrder={onFocusOrder}
                onAddToCart={onAddToCart}
              />
            ))}

            {isTyping && (
              <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/10 text-xs text-slate-300">
                <Sparkles className="w-3.5 h-3.5 text-cyanAccent animate-spin" />
                <span>Checking pharmacy inventory...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              dispatchUserMessage(input)
            }}
            className="p-3 bg-white/5 border-t border-white/10 flex items-center gap-2"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Upload Prescription (Rx)"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-mintAccent transition-colors shrink-0"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search Dolo, Insulin, fever, or #MED-2049..."
              className="flex-1 bg-obsidian/80 border border-white/10 focus:border-cyanAccent focus:outline-none rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2.5 rounded-xl bg-cyanAccent text-obsidian hover:brightness-110 transition-all shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => onToggle(!isOpen)}
        className="group flex items-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-cyanAccent to-mintAccent text-obsidian font-display font-bold text-xs sm:text-sm shadow-[0_10px_35px_rgba(0,240,255,0.35)] hover:scale-105 transition-transform"
      >
        <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
        <span>{isOpen ? 'Minimize MedBot' : 'MedBot AI'}</span>
      </button>
    </div>
  )
}
