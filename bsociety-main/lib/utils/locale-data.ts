import { createClient } from "@/lib/supabase/server"

export async function getLocalizedProducts(locale: string) {
  const supabase = await createClient()

  const { data: products, error } = await supabase
    .from("products")
    .select(`
      id,
      name_en,
      name_ar,
      description_en,
      description_ar,
      price,
      image_url,
      is_available,
      categories (
        id,
        name_en,
        name_ar
      )
    `)
    .eq("is_available", true)

  if (error) {
    console.error("Error fetching products:", error)
    return []
  }

  return (
    products?.map((product) => ({
      ...product,
      name: locale === "ar" ? product.name_ar : product.name_en,
      description: locale === "ar" ? product.description_ar : product.description_en,
      category: {
        ...product.categories,
        name: locale === "ar" ? product.categories?.name_ar : product.categories?.name_en,
      },
    })) || []
  )
}

export async function getLocalizedRooms(locale: string) {
  const supabase = await createClient()

  const { data: rooms, error } = await supabase.from("rooms").select("*").eq("is_available", true)

  if (error) {
    console.error("Error fetching rooms:", error)
    return []
  }

  return (
    rooms?.map((room) => ({
      ...room,
      name: locale === "ar" ? room.name_ar : room.name_en,
      description: locale === "ar" ? room.description_ar : room.description_en,
      amenities: locale === "ar" ? room.amenities_ar : room.amenities_en,
    })) || []
  )
}
