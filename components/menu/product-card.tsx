"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCartStore } from "@/lib/store/cart-store"
import type { Product } from "@/lib/data/menu-data"
import { Plus } from "lucide-react"

interface ProductCardProps {
  product: Product
  language?: "en" | "ar"
}

export function ProductCard({ product, language = "en" }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      nameAr: product.nameAr,
      price: product.price,
      image: product.image,
      category: product.category,
    })
  }

  const displayName = language === "ar" ? product.nameAr : product.name
  const displayDescription = language === "ar" ? product.descriptionAr : product.description

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={displayName}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.featured && (
          <Badge className="absolute top-2 left-2 bg-secondary text-secondary-foreground">
            {language === "ar" ? "مميز" : "Featured"}
          </Badge>
        )}
      </div>

      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-balance">{displayName}</h3>
          <span className="text-lg font-bold text-primary">{product.price} EGP</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{displayDescription}</p>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAddToCart} className="w-full bg-primary hover:bg-primary/90" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          {language === "ar" ? "أضف للسلة" : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  )
}
