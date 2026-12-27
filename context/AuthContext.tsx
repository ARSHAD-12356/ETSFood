"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export interface User {
  id: string | number
  name: string
  email: string
  phone?: string
  role?: string
}

export interface AuthContextType {
  isLoggedIn: boolean
  user: User | null
  isLoading: boolean
  login: (userData?: Partial<User>) => void
  logout: () => void
  isAuthModalOpen: boolean
  openAuthModal: () => void
  closeAuthModal: () => void
  requireAuth: (onAuthenticatedAction: () => void) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEY = "etsfoods_auth_user"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  // Initialize from storage or check PHP session
  useEffect(() => {
    try {
      // In production with PHP backend, this can call an endpoint e.g.:
      // fetch('/api/auth/session.php', { credentials: 'include' })
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setUser(JSON.parse(stored))
      }
    } catch (e) {
      console.error("Failed to load auth session", e)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const login = (userData?: Partial<User>) => {
    const newUser: User = {
      id: userData?.id || "user_101",
      name: userData?.name || "Member",
      email: userData?.email || "customer@etsfoods.com",
      phone: userData?.phone || "+91 98765 43210",
      role: userData?.role || "customer",
    }
    setUser(newUser)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    } catch (e) {
      console.error("Failed to save auth session", e)
    }
    setIsAuthModalOpen(false)
  }

  const logout = () => {
    setUser(null)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (e) {
      console.error("Failed to clear auth session", e)
    }
  }

  const openAuthModal = () => setIsAuthModalOpen(true)
  const closeAuthModal = () => setIsAuthModalOpen(false)

  // Helper guard: execute action if logged in, otherwise prompt login
  const requireAuth = (onAuthenticatedAction: () => void): boolean => {
    if (user) {
      onAuthenticatedAction()
      return true
    } else {
      openAuthModal()
      return false
    }
  }

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: !!user,
        user,
        isLoading,
        login,
        logout,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        requireAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
