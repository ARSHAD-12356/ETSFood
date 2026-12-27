"use client"

import React from "react"
import { AuthProvider } from "@/context/AuthContext"
import { CartProvider } from "@/context/CartContext"
import { AuthModal } from "@/components/AuthModal"
import { CartDrawer } from "@/components/CartDrawer"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        {children}
        <CartDrawer />
      </CartProvider>
      <AuthModal />
    </AuthProvider>
  )
}
