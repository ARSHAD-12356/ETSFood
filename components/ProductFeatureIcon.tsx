import { FlaskConical, Leaf, ShieldCheck, Sprout } from "lucide-react"
import type { FeatureIcon } from "@/lib/products"

// Same outline icons the homepage product rows use
export function ProductFeatureIcon({ icon, size = 20, color = "#1B6A3E" }: { icon: FeatureIcon; size?: number; color?: string }) {
  switch (icon) {
    case "seeds":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          <path d="M7 14c0-2.5 2-4.5 4.5-4.5" />
        </svg>
      )
    case "rosette":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2a4 4 0 0 0-3 6.65 4 4 0 0 0-6.65 3 4 4 0 0 0 3 6.65 4 4 0 0 0 6.65 3 4 4 0 0 0 6.65-3 4 4 0 0 0 3-6.65 4 4 0 0 0-6.65-3A4 4 0 0 0 12 2z" />
        </svg>
      )
    case "leaf":
      return <Leaf size={size} strokeWidth={1.9} color={color} aria-hidden="true" />
    case "shield":
      return <ShieldCheck size={size} strokeWidth={1.9} color={color} aria-hidden="true" />
    case "sprout":
      return <Sprout size={size} strokeWidth={1.9} color={color} aria-hidden="true" />
    default:
      return <FlaskConical size={size} strokeWidth={1.9} color={color} aria-hidden="true" />
  }
}
