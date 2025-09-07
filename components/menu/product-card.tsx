"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Coffee, Cake, Glasses } from "lucide-react"
import { useCartStore } from "@/lib/store/cart-store"
import { useLocale } from "next-intl"

interface Product {
  id: string
  name_en: string
  name_ar: string
  price: number
  image: string
  category: string
  description_en?: string
  description_ar?: string
  is_available: boolean
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore()
  const language = useLocale()

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "drinks":
        return <Glasses className="h-4 w-4" />
      case "cakes":
        return <Cake className="h-4 w-4" />
      case "sandwiches":
        return <Coffee className="h-4 w-4" />
      default:
        return <Coffee className="h-4 w-4" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "drinks":
        return "bg-blue-100 text-blue-800"
      case "cakes":
        return "bg-pink-100 text-pink-800"
      case "sandwiches":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name_en,
      nameAr: product.name_ar,
      price: product.price,
      image: product.image,
      category: product.category,
    })
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="relative h-48">
        <Image
          src={product.image || "/assets/logo-bsociety.jpg"}
          alt={language === "ar" ? product.name_ar : product.name_en}
          fill
          className="object-cover"
        />
        <div className="absolute top-2 right-2">
          <Badge className={getCategoryColor(product.category)}>
            {getCategoryIcon(product.category)}
            <span className="ml-1">{product.category}</span>
          </Badge>
        </div>
        {!product.is_available && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <Badge variant="secondary">Unavailable</Badge>
          </div>
        )}
      </div>
      <CardHeader>
        <CardTitle className="text-lg">
          {language === "ar" ? product.name_ar : product.name_en}
        </CardTitle>
        {product.description_en && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {language === "ar" ? product.description_ar : product.description_en}
          </p>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">EGP {product.price}</span>
          <Button
            onClick={handleAddToCart}
            disabled={!product.is_available}
            size="sm"
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
