import type { Metadata } from "next"
import { ShoppingBag } from "lucide-react"
import { PageHero, PageShell } from "@/components/PageShell"
import { ProductCatalogue } from "@/components/ProductCatalogue"
import { rangeOrder, ranges } from "@/lib/products"

export const metadata: Metadata = {
  title: "Our Products – ETSFoods",
  description: "Gold Premium, Gold, Silver Premium and Silver makhana in 250g, 200g and 100g packs.",
}

export default function ProductsPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Products"
        icon={ShoppingBag}
        title="Our"
        accent="Products"
        description="Four grades of makhana from the wetlands of Bihar, each in three pack sizes. Find the one that suits your kitchen."
        visual={
          <div className="page-hero-packets" aria-hidden="true">
            {rangeOrder.map((id) => (
              <img key={id} src={ranges[id].cardImage} alt="" />
            ))}
          </div>
        }
      />
      <ProductCatalogue />
    </PageShell>
  )
}
