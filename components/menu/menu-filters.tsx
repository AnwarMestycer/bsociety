"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Coffee, Cake, Glass, Sandwich } from "lucide-react"
import { useLocale } from "next-intl"

interface MenuFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export function MenuFilters({ selectedCategory, onCategoryChange }: MenuFiltersProps) {
  const language = useLocale()

  const categories = [
    { id: "all", name: "All", nameAr: "الكل", icon: Coffee },
    { id: "drinks", name: "Drinks", nameAr: "المشروبات", icon: Glass },
    { id: "cakes", name: "Cakes", nameAr: "الكيك", icon: Cake },
    { id: "sandwiches", name: "Sandwiches", nameAr: "الساندويتشات", icon: Sandwich },
  ]

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {categories.map((category) => {
        const Icon = category.icon
        const isSelected = selectedCategory === category.id
        
        return (
          <Button
            key={category.id}
            variant={isSelected ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(category.id)}
            className="flex items-center gap-2"
          >
            <Icon className="h-4 w-4" />
            {language === "ar" ? category.nameAr : category.name}
            {isSelected && <Badge variant="secondary" className="ml-1">•</Badge>}
          </Button>
        )
      })}
    </div>
  )
}
