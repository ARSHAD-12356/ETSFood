import { Leaf, ShieldCheck, Sprout, UsersRound } from "lucide-react"

// Story content shared by the homepage section and the About page

export const journeyCards = [
  {
    caption: "Sourced from Bihar Farmers",
    detail: "It begins in the ponds of Bihar, where farmers we know and trust gather makhana seeds by hand.",
    image: "/assets/our-story/story-farmer-sourcing.webp",
    alt: "A farmer tending makhana leaves in a Bihar wetland",
    tilt: "left",
  },
  {
    caption: "Carefully Processed",
    detail: "The seeds are cleaned, dried, roasted and popped with minimal processing, so the natural taste and crunch stay intact.",
    image: "/assets/our-story/story-fresh-makhana.webp",
    alt: "Fresh makhana in a wooden bowl",
    tilt: "right",
  },
  {
    caption: "Hygienically Packed",
    detail: "Every batch is sorted by size and quality, then packed in clean conditions with nothing added.",
    image: "/assets/our-story/story-hygienic-processing.webp",
    alt: "Gloved hands sorting makhana on a clean work surface",
    tilt: "left",
  },
  {
    caption: "Delivered to Your Home",
    detail: "Sealed for freshness and sent to you, ready to roast, season or enjoy straight from the pack.",
    image: "/assets/etsfoods_ui/products/packet-gold-premium-card.webp",
    alt: "ETSFoods Gold Premium Makhana packaging",
    tilt: "right",
    product: true,
  },
]

export const storyBenefits = [
  {
    title: "Direct from Farmers",
    description: "Sourced from trusted Bihar farmers",
    Icon: Leaf,
  },
  {
    title: "Naturally Processed",
    description: "Minimal processing to retain purity",
    Icon: Sprout,
  },
  {
    title: "Quality Checked",
    description: "Strict quality control for the best taste",
    Icon: ShieldCheck,
  },
  {
    title: "Empowering Communities",
    description: "Supporting local farmers and families",
    Icon: UsersRound,
  },
]
