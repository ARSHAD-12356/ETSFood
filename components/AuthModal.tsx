"use client"

import React, { useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { X, Lock, Mail, User as UserIcon, ArrowRight, ShieldCheck, Leaf } from "lucide-react"

export function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, login } = useAuth()
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")

  if (!isAuthModalOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login({
      name: name || (isRegister ? "New Member" : "Makhana Lover"),
      email: email || "customer@etsfoods.com",
    })
  }

  return (
    <div
      className="auth-modal-backdrop"
      onClick={closeAuthModal}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="auth-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="auth-modal-close"
          onClick={closeAuthModal}
          aria-label="Close dialog"
        >
          <X size={20} />
        </button>

        <div className="auth-modal-header">
          <div className="auth-modal-icon">
            <Leaf size={24} />
          </div>
          <h3>{isRegister ? "Create Account" : "Welcome Back"}</h3>
          <p>
            {isRegister
              ? "Join ETSFoods for farm-fresh makhana, order tracking & rewards"
              : "Login to access your orders, saved wishlist & rapid checkout"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {isRegister && (
            <div className="form-group">
              <label htmlFor="auth-name">Full Name</label>
              <div className="input-wrap">
                <UserIcon size={18} />
                <input
                  id="auth-name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={isRegister}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="auth-email">Email or Mobile Number</label>
            <div className="input-wrap">
              <Mail size={18} />
              <input
                id="auth-email"
                type="text"
                placeholder="you@example.com or mobile"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="auth-password">Password</label>
            <div className="input-wrap">
              <Lock size={18} />
              <input
                id="auth-password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="auth-submit-btn">
            <span>{isRegister ? "Create Account" : "Sign In"}</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="auth-modal-footer">
          <p>
            {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              className="auth-switch-btn"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? "Sign In" : "Register Now"}
            </button>
          </p>

          <div className="auth-security-badge">
            <ShieldCheck size={15} />
            <span>100% Secure &amp; Hygienic ETSFoods Portal</span>
          </div>
        </div>
      </div>
    </div>
  )
}
