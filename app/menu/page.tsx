"use client"

import { useState, useMemo, useEffect } from "react"
import { ProductCard } from "@/components/menu/product-card"
import { MenuFilters } from "@/components/menu/menu-filters"
import { getProducts, getCategories, getBranches, type Product, type Category, type Branch } from "@/lib/services/supabase-service"
import { Loader2 } from "lucide-react"
import { useLocale } from "next-intl"

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedBranch, setSelectedBranch] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [branches, setBranches] = useState<Branch[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const language = useLocale() // This will be dynamic with i18n later

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        const [productsData, categoriesData, branchesData] = await Promise.all([
          getProducts(), 
          getCategories(),
          getBranches()
        ])

        setProducts(productsData)
        setCategories([{ id: "all", name_en: "All Items", name_ar: "جميع العناصر" }, ...categoriesData])
        setBranches([{ id: "all", name_en: "All Branches", name_ar: "جميع الفروع" }, ...branchesData])
      } catch (err) {
        console.error("Error fetching menu data:", err)
        setError("Failed to load menu data")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const filteredProducts = useMemo(() => {
    let filtered = products

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((product) => product.category_id === selectedCategory)
    }

    // Filter by branch
    if (selectedBranch !== "all") {
      filtered = filtered.filter((product) => 
        product.branch_id === null || product.branch_id === selectedBranch
      )
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (product) =>
          product.name_en.toLowerCase().includes(query) ||
          product.name_ar.includes(query) ||
          product.description_en.toLowerCase().includes(query) ||
          product.description_ar.includes(query),
      )
    }

    return filtered
  }, [products, selectedCategory, selectedBranch, searchQuery])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="ml-2">Loading menu...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <p className="text-lg text-red-500 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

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
          selectedBranch={selectedBranch}
          onBranchChange={setSelectedBranch}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          language={language}
          categories={categories}
          branches={branches}
        />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} language={language} branches={branches} />
        ))}
      </div>

      {/* No Results */}
      {filteredProducts.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">
            {language === "ar" ? "لم يتم العثور على منتجات" : "No products found"}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {language === "ar"
              ? "جرب البحث بكلمات مختلفة أو اختر فئة أخرى أو فرعًا آخر"
              : "Try searching with different keywords or select another category or branch"}
          </p>
        </div>
      )}
    </div>
  )
}