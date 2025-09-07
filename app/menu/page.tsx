"use client"

import { useState, useMemo } from "react"
import { ProductCard } from "@/components/menu/product-card"
import { MenuFilters } from "@/components/menu/menu-filters"
import { menuData } from "@/lib/data/menu-data"
import { useLocale } from "next-intl"

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const language = useLocale()

  const filteredProducts = useMemo(() => {
    let filtered = menuData

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.nameAr.includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.descriptionAr.includes(query),
      )
    }

    return filtered
  }, [selectedCategory, searchQuery])

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Our Menu</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Discover our carefully curated selection of premium beverages, artisanal desserts, and gourmet sandwiches
        </p>
      </div>

      {/* Filters */}
      <div className="mb-12">
        <MenuFilters
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={{
            id: product.id,
            name_en: product.name,
            name_ar: product.nameAr,
            price: product.price,
            image: product.image,
            category: product.category,
            description_en: product.description,
            description_ar: product.descriptionAr,
            is_available: true
          }} />
        ))}
      </div>

      {/* No Results */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">
            {language === "ar" ? "لم يتم العثور على منتجات" : "No products found"}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {language === "ar"
              ? "جرب البحث بكلمات مختلفة أو اختر فئة أخرى"
              : "Try searching with different keywords or select another category"}
          </p>
        </div>
      )}
    </div>
  )
}
