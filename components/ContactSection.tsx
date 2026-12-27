"use client"

import React, { useState } from "react"
import { CheckCircle2, Headphones, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react"
import { useInView } from "./useScrollAnimation"
import { ETSFOODS_WHATSAPP_DISPLAY, whatsappLink } from "@/lib/brand"

const topics = ["Product Enquiry", "Bulk / Wholesale Order", "Order Support", "Feedback", "Other"]

interface FormState {
  name: string
  phone: string
  email: string
  topic: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const emptyForm: FormState = { name: "", phone: "", email: "", topic: topics[0], message: "" }

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {}
  if (form.name.trim().length < 2) errors.name = "Please enter your name."
  const digits = form.phone.replace(/\D/g, "")
  if (digits.length < 10 || digits.length > 13) errors.phone = "Please enter a valid phone number."
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address."
  }
  if (form.message.trim().length < 5) errors.message = "Please tell us a little about your query."
  return errors
}

function buildMessage(form: FormState) {
  return [
    "Hello ETSFoods! I have a query from your website.",
    "",
    `*Name:* ${form.name.trim()}`,
    `*Phone:* ${form.phone.trim()}`,
    form.email.trim() ? `*Email:* ${form.email.trim()}` : null,
    `*Topic:* ${form.topic}`,
    "",
    "*Message:*",
    form.message.trim(),
  ]
    .filter((line) => line !== null)
    .join("\n")
}

const contactDetails = [
  {
    Icon: MessageCircle,
    label: "WhatsApp",
    value: ETSFOODS_WHATSAPP_DISPLAY,
    href: whatsappLink(),
    external: true,
  },
  { Icon: Phone, label: "Call Us", value: "+91 89810 88343", href: "tel:+918981088343" },
  { Icon: Mail, label: "Email", value: "info@etsfoods.com", href: "mailto:info@etsfoods.com" },
  {
    Icon: MapPin,
    label: "Visit Us",
    value: "2nd Floor, Shanti Complex, Ramnagari, Ashiana Digha Road, Patna - 800025",
  },
]

export function ContactSection({ showHeader = true }: { showHeader?: boolean }) {
  const { ref, isInView } = useInView<HTMLElement>({
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  })
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [sentLink, setSentLink] = useState<string | null>(null)

  const update = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    const firstInvalid = (Object.keys(found) as (keyof FormState)[])[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    // A static site can't send messages itself: open WhatsApp with the query
    // pre-filled; the visitor taps Send there.
    const link = whatsappLink(buildMessage(form))
    window.open(link, "_blank", "noopener,noreferrer")
    setSentLink(link)
  }

  const fieldProps = (field: keyof FormState) => ({
    id: `contact-${field}`,
    name: field,
    value: form[field],
    onChange: update(field),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  })

  const fieldError = (field: keyof FormState) =>
    errors[field] ? (
      <span className="contact-field-error" id={`contact-${field}-error`} role="alert">
        {errors[field]}
      </span>
    ) : null

  return (
    <section
      id="contact"
      ref={ref}
      className={`contact-section ${showHeader ? "" : "contact-section--page"} ${isInView ? "is-in-view" : ""}`}
      aria-label="Contact ETSFoods"
    >
      <div className="contact-container">
        {showHeader && (
          <header className="why-header-wrapper contact-header">
            <div className="why-emblem-header" aria-hidden="true">
              <span className="why-emblem-line" />
              <Headphones className="why-emblem-icon" size={21} strokeWidth={1.8} />
              <span className="why-emblem-line" />
            </div>
            <h2 className="why-heading" id="contact-heading">
              <span className="why-heading-green">Contact </span>
              <span className="why-heading-gold">Us</span>
            </h2>
            <p className="why-description">
              Questions about our makhana, bulk orders or an existing order? Send us a message and our team will
              reply on WhatsApp.
            </p>
          </header>
        )}

        <div className="contact-grid">
          {/* Info panel */}
          <aside className="contact-info" aria-label="ETSFoods contact details">
            <h3 className="contact-info-title">Let&apos;s talk makhana</h3>
            <p className="contact-info-text">
              Reach us directly or fill in the form — your query opens in WhatsApp, ready to send.
            </p>
            <ul className="contact-info-list">
              {contactDetails.map(({ Icon, label, value, href, external }) => {
                const body = (
                  <>
                    <span className="contact-info-icon">
                      <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span className="contact-info-label">
                      <small>{label}</small>
                      <span>{value}</span>
                    </span>
                  </>
                )
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        className="contact-info-row"
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="contact-info-row">{body}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </aside>

          {/* Enquiry form */}
          <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Send us a query on WhatsApp">
            <div className="contact-form-row">
              <label className="contact-field">
                <span className="contact-label">
                  Full Name <span aria-hidden="true">*</span>
                </span>
                <input type="text" autoComplete="name" placeholder="Your name" required {...fieldProps("name")} />
                {fieldError("name")}
              </label>
              <label className="contact-field">
                <span className="contact-label">
                  Phone Number <span aria-hidden="true">*</span>
                </span>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  required
                  {...fieldProps("phone")}
                />
                {fieldError("phone")}
              </label>
            </div>

            <div className="contact-form-row">
              <label className="contact-field">
                <span className="contact-label">
                  Email <span className="contact-optional">(optional)</span>
                </span>
                <input type="email" autoComplete="email" placeholder="you@example.com" {...fieldProps("email")} />
                {fieldError("email")}
              </label>
              <label className="contact-field">
                <span className="contact-label">Topic</span>
                <select {...fieldProps("topic")}>
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="contact-field">
              <span className="contact-label">
                Your Message <span aria-hidden="true">*</span>
              </span>
              <textarea rows={5} placeholder="How can we help you?" required {...fieldProps("message")} />
              {fieldError("message")}
            </label>

            <div className="contact-form-footer">
              <button type="submit" className="contact-submit">
                <Send size={18} strokeWidth={2.2} aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </button>
              <p className="contact-form-note">
                Opens WhatsApp with your message to {ETSFOODS_WHATSAPP_DISPLAY}.
              </p>
            </div>

            {sentLink && (
              <div className="contact-success" role="status">
                <CheckCircle2 size={20} strokeWidth={2} aria-hidden="true" />
                <p>
                  WhatsApp has opened with your message — just tap <strong>Send</strong>. Didn&apos;t open?{" "}
                  <a href={sentLink} target="_blank" rel="noopener noreferrer">
                    Open WhatsApp
                  </a>
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
