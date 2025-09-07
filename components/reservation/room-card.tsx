"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Clock, Calendar, MapPin } from "lucide-react"
import { useLocale } from "next-intl"

interface Room {
  id: string
  name_en: string
  name_ar: string
  capacity: number
  duration: string
  price: number
  image: string
  description_en?: string
  description_ar?: string
  amenities?: string[]
  is_available: boolean
}

interface RoomCardProps {
  room: Room
  onReserve: (room: Room) => void
}

export function RoomCard({ room, onReserve }: RoomCardProps) {
  const language = useLocale()

  const getCapacityColor = (capacity: number) => {
    if (capacity <= 2) return "bg-green-100 text-green-800"
    if (capacity <= 4) return "bg-blue-100 text-blue-800"
    if (capacity <= 6) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="relative h-48">
        <Image
          src={room.image || "/assets/logo-bsociety.jpg"}
          alt={language === "ar" ? room.name_ar : room.name_en}
          fill
          className="object-cover"
        />
        <div className="absolute top-2 right-2 flex gap-2">
          <Badge className={getCapacityColor(room.capacity)}>
            <Users className="h-3 w-3 mr-1" />
            {room.capacity}
          </Badge>
          <Badge variant={room.is_available ? "default" : "secondary"}>
            {room.is_available ? "Available" : "Occupied"}
          </Badge>
        </div>
      </div>
      <CardHeader>
        <CardTitle className="text-lg">
          {language === "ar" ? room.name_ar : room.name_en}
        </CardTitle>
        {room.description_en && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {language === "ar" ? room.description_ar : room.description_en}
          </p>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="h-4 w-4" />
            <span>Capacity: {room.capacity} people</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span>Duration: {room.duration.replace("_", " ")}</span>
          </div>
          {room.amenities && room.amenities.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{room.amenities.slice(0, 2).join(", ")}</span>
              {room.amenities.length > 2 && <span>+{room.amenities.length - 2} more</span>}
            </div>
          )}
        </div>
        <div className="flex justify-between items-center mt-4">
          <span className="text-2xl font-bold text-primary">EGP {room.price}</span>
          <Button
            onClick={() => onReserve(room)}
            disabled={!room.is_available}
            className="flex items-center gap-2"
          >
            <Calendar className="h-4 w-4" />
            Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
