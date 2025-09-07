import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Building, Users, Clock } from "lucide-react"
import Image from "next/image"

export default async function RoomsPage() {
  const supabase = await createClient()

  // Get rooms
  const { data: rooms, error } = await supabase
    .from("rooms")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching rooms:", error)
  }

  const getCapacityColor = (capacity: number) => {
    if (capacity <= 2) return "bg-green-100 text-green-800"
    if (capacity <= 4) return "bg-blue-100 text-blue-800"
    if (capacity <= 6) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  const getStatusColor = (isAvailable: boolean) => {
    return isAvailable ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Rooms Management</h1>
          <p className="text-gray-600">Manage your meeting rooms and spaces</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Room
        </Button>
      </div>

      {rooms && rooms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <Card key={room.id} className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src={room.image || "/assets/logo-bsociety.png"}
                  alt={room.name_en}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Badge className={getCapacityColor(room.capacity)}>
                    <Users className="h-3 w-3 mr-1" />
                    {room.capacity}
                  </Badge>
                  <Badge className={getStatusColor(room.is_available)}>
                    {room.is_available ? "Available" : "Occupied"}
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{room.name_en}</CardTitle>
                <CardDescription>{room.name_ar}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Capacity:</span>
                    <span className="font-semibold">{room.capacity} people</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Duration:</span>
                    <span className="font-semibold">{room?.duration?.replace("_", " ")}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Price:</span>
                    <span className="font-semibold">EGP {room?.price}</span>
                  </div>
                  {room.description_en && (
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {room.description_en}
                    </p>
                  )}
                  {room.amenities && room.amenities.length > 0 && (
                    <div className="mt-2">
                      <span className="text-sm text-gray-600">Amenities:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {room.amenities.slice(0, 3).map((amenity: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {amenity}
                          </Badge>
                        ))}
                        {room.amenities.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{room.amenities.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <CardContent>
            <Building className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No Rooms Found</h3>
            <p className="text-gray-500 mb-4">Start by adding your first meeting room or space.</p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Room
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
