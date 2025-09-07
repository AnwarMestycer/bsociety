"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import type { Category } from "@/lib/services/supabase-service"

interface MenuFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  language?: "en" | "ar" | string
  categories: Category[]
}

export function MenuFilters({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  language = "en",
  categories,
}: MenuFiltersProps) {
  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder={language === "ar" ? "ابحث في القائمة..." : "Search menu..."}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            onClick={() => onCategoryChange(category.id)}
            className="min-w-0"
          >
            {language === "ar" ? category.name_ar : category.name_en}
          </Button>
        ))}
      </div>
    </div>
  )
}
