import type { Metadata } from "next"
import { ChevronDown, Headphones, MapPin } from "lucide-react"
import { PageHero, PageShell } from "@/components/PageShell"
import { ContactSection } from "@/components/ContactSection"
import { Reveal } from "@/components/Reveal"

export const metadata: Metadata = {
  title: "Contact Us – ETSFoods",
  description: "Questions about makhana, bulk orders or an existing order? Reach the ETSFoods team in Patna.",
}

const address = "2nd Floor, Shanti Complex, Ramnagari, Ashiana Digha Road, Patna - 800025"

const faqs = [
  {
    q: "How do I place an order?",
    a: "Add the packs you want to your cart, open the cart and tap “Order on WhatsApp”. Your full order opens in WhatsApp, ready to send, and our team takes it from there.",
  },
  {
    q: "Do you offer free shipping?",
    a: "Yes, shipping is free on orders above ₹499.",
  },
  {
    q: "What is the difference between the grades?",
    a: "Mainly seed size and selection. Gold Premium has extra large, handpicked seeds, Gold has large seeds, Silver Premium has medium-large handpicked seeds, and Silver is our everyday value pack.",
  },
  {
    q: "How should I store makhana?",
    a: "Keep it in a cool, dry place and in an airtight container once the pack is open. If it loses its crunch, dry roast it on low heat for a few minutes.",
  },
  {
    q: "Can I order in bulk?",
    a: "Yes. Choose “Bulk / Wholesale Order” in the form above and tell us the grade and quantity you need.",
  },
]

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Contact"
        icon={Headphones}
        title="Let’s Talk"
        accent="Makhana"
        description="Questions about our makhana, bulk orders or an existing order? Send us a message and our team will reply on WhatsApp."
      />
      <ContactSection showHeader={false} />

      <section className="page-section contact-more" aria-labelledby="contact-faq">
        <Reveal id="contact-faq" className="contact-more-grid">
          <div className="contact-visit">
            <MapPin size={28} strokeWidth={1.7} aria-hidden="true" />
            <h2>Visit our office</h2>
            <p>{address}</p>
            <a
              className="page-btn page-btn--gold"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
          </div>
          <div>
            <h2 className="page-heading" id="contact-faq">
              Common <span>questions</span>
            </h2>
            <div className="faq-list">
              {faqs.map(({ q, a }) => (
                <details key={q} name="faq">
                  <summary>
                    {q}
                    <ChevronDown size={20} strokeWidth={2} aria-hidden="true" />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  )
}
