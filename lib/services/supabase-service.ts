import { createClient } from "@/lib/supabase/client"

export interface Product {
  id: string
  name_en: string
  name_ar: string
  description_en: string
  description_ar: string
  price: number
  image_url: string
  category_id: string
  is_available: boolean
  categories?: {
    id: string
    name_en: string
    name_ar: string
  }
  branch_id: string
}

export interface Room {
  id: string
  name_en: string
  name_ar: string
  description_en: string
  description_ar: string
  capacity: number
  price_full_day: number
  price_half_day: number
  image_url: string
  amenities_en: string[]
  amenities_ar: string[]
  is_available: boolean
  price: number
  bookingRules: {
    minAdvanceHours: number
    maxAdvanceDays: number
    cancellationHours: number
  }
  operatingHours: {
    start: string
    end: string
    days: string[]
  }
  locationAr: string
  sizeAr: string
  featuresAr: string[]
  amenities: string[]
  location: string
  size: string
  features: string[]
  duration: string
}

export interface Category {
  id: string
  name_en: string
  name_ar: string
}
export interface Branch {
  id: string
  name_en: string
  name_ar: string
  address_en?: string
  address_ar?: string
  phone?: string
  created_at?: string
  updated_at?: string
}

export async function getBranches(): Promise<Branch[]> {
    const supabase = createClient()

  try {
    const { data, error } = await supabase
      .from('branches')
      .select('*')
      .order('name_en')

    if (error) {
      console.error('Error fetching branches:', error)
      throw error
    }

    return data || []
  } catch (error) {
    console.error('Error fetching branches:', error)
    throw error
  }
}

export async function getCategories(): Promise<Category[]> {
  const supabase = createClient()
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name_en')

    if (error) {
      console.error('Error fetching categories:', error)
      throw error
    }

    return data || []
  } catch (error) {
    console.error('Error fetching categories:', error)
    throw error
  }
}

export async function getProducts(): Promise<Product[]> {
    const supabase = createClient()

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_available', true)
      .order('name_en')

    if (error) {
      console.error('Error fetching products:', error)
      throw error
    }

    return data || []
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

export async function getRooms() {
  const supabase = createClient()

  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("is_available", true)
    .order("capacity", { ascending: true })

  if (error) {
    console.error("Error fetching rooms:", error)
    throw error
  }

  return data as Room[]
}

export async function getProductsByCategory(categoryId: string) {
  const supabase = createClient()

  const { data, error } = await supabase
    .from("products")
    .select(`
      *,
      categories (
        id,
        name_en,
        name_ar
      )
    `)
    .eq("category_id", categoryId)
    .eq("is_available", true)
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Error fetching products by category:", error)
    throw error
  }

  return data as Product[]
}

export async function searchProducts(query: string) {
  const supabase = createClient()

  const { data, error } = await supabase
    .from("products")
    .select(`
      *,
      categories (
        id,
        name_en,
        name_ar
      )
    `)
    .or(
      `name_en.ilike.%${query}%,name_ar.ilike.%${query}%,description_en.ilike.%${query}%,description_ar.ilike.%${query}%`,
    )
    .eq("is_available", true)
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Error searching products:", error)
    throw error
  }

  return data as Product[]
}
