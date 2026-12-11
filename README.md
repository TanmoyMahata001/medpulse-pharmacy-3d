# MedPulse Pharmacy — 3D Express Medicine Delivery Website

**Live Demo:** https://medpulse-pharmacy-3d.netlify.app

A public-ready, dark-themed 3D online pharmacy and 15-minute express medicine delivery platform built with **React, TypeScript, Three.js (`@react-three/fiber`), Lenis smooth scroll, Tailwind CSS**, and an integrated **MedBot AI** pharmacy assistant.

## Key Features

- **Apollo / Tata 1mg Style Medicine Search & Storefront:**
  - Instant search by medicine name, salt composition, manufacturer, or symptom (`Dolo`, `Insulin`, `fever`, `acidity`, etc.).
  - Category filters (`Pain & Fever`, `Diabetes Cold-Chain`, `Cold & Allergy`, `Vitamins`, `Cardiac Care`, `Digestive Care`) plus `Cold-Chain Only` and `OTC` toggles.
- **Shopping Cart, Rx Upload & Live Express Checkout:**
  - Slide-over cart drawer with quantity controls, MRP savings, Rx attachment, and delivery address/payment checkout (`UPI`, `Card`, `Cash on Delivery`).
  - Placing an order generates a live Order ID and adds it straight onto the **3D Express Delivery Map**.
- **3-Tier Zero-Lag 3D WebGL Performance (Phone, Tablet & Laptop):**
  - Adaptive DPR, instanced 3D city blocks (`2` draw calls instead of `61`), lightweight standard materials, and automatic off-screen section culling.
- **MedBot AI Pharmacy Assistant:**
  - Search medicines & add directly to cart from chat, upload prescriptions, and track live orders on the 3D map.

## Run Locally

```bash
npm install
npm run dev
```

## Customize Pharmacy Details

Edit `PHARMACY_BRAND`, `MEDICINE_CATALOG`, and `INITIAL_ORDERS` in `src/data/medicineData.ts`.
