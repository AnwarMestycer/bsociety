"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, MapPin, Filter } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Category, Branch } from "@/lib/services/supabase-service"

interface MenuFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  selectedBranch: string
  onBranchChange: (branch: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  language: string
  categories: Category[]
  branches: Branch[]
}

export function MenuFilters({
  selectedCategory,
  onCategoryChange,
  selectedBranch,
  onBranchChange,
  searchQuery,
  onSearchChange,
  language,
  categories,
  branches,
}: MenuFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder={
            language === "ar" 
              ? "ابحث في القائمة..." 
              : "Search menu..."
          }
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filters Row */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
        {/* Branch Filter */}
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <Select value={selectedBranch} onValueChange={onBranchChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue 
                placeholder={language === "ar" ? "اختر الفرع" : "Select Branch"} 
              />
            </SelectTrigger>
            <SelectContent>
              {branches.map((branch) => (
                <SelectItem key={branch.id} value={branch.id}>
                  {language === "ar" ? branch.name_ar : branch.name_en}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={selectedCategory} onValueChange={onCategoryChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue 
                placeholder={language === "ar" ? "اختر الفئة" : "Select Category"} 
              />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {language === "ar" ? category.name_ar : category.name_en}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Reset Filters Button */}
        {(selectedCategory !== "all" || selectedBranch !== "all" || searchQuery.trim()) && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              onCategoryChange("all")
              onBranchChange("all")
              onSearchChange("")
            }}
          >
            {language === "ar" ? "مسح الفلاتر" : "Clear Filters"}
          </Button>
        )}
      </div>
    </div>
  )
}