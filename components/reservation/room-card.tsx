"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Clock, MapPin, Wifi, Coffee, Monitor, Calendar, Star } from "lucide-react"
import { useLocale } from "next-intl"

interface Room {
  id: string
  name_en: string
  name_ar: string
  capacity: number
  duration: string
  price: number
  image: string
  description_en: string
  description_ar: string
  amenities: string[]
  is_available: boolean
  location: string
  locationAr: string
  size: string
  sizeAr: string
  features: string[]
  featuresAr: string[]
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
}

interface RoomCardProps {
  room: Room
  onReserve: (room: Room) => void
}

export function RoomCard({ room, onReserve }: RoomCardProps) {
  const language = useLocale()

  const getCapacityColor = (capacity: number) => {
    if (capacity <= 4) return "bg-green-100 text-green-800"
    if (capacity <= 8) return "bg-blue-100 text-blue-800"
    if (capacity <= 12) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  const getAmenityIcon = (amenity: string) => {
    const amenityLower = amenity.toLowerCase()
    if (amenityLower.includes("wifi")) return <Wifi className="h-3 w-3" />
    if (amenityLower.includes("coffee")) return <Coffee className="h-3 w-3" />
    if (amenityLower.includes("screen") || amenityLower.includes("tv") || amenityLower.includes("projector")) return <Monitor className="h-3 w-3" />
    return <Star className="h-3 w-3" />
  }

  const formatDuration = (duration: string) => {
    return duration.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase())
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-200 group">
      <div className="relative h-48">
        <Image
          src={room.image || "/assets/logo-bsociety.jpg"}
          alt={language === "ar" ? room.name_ar : room.name_en}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <Badge className={getCapacityColor(room.capacity)}>
            <Users className="h-3 w-3 mr-1" />
            {room.capacity}
          </Badge>
          <Badge variant={room.is_available ? "default" : "secondary"}>
            {room.is_available ? "Available" : "Occupied"}
          </Badge>
        </div>
        {!room.is_available && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <Badge variant="destructive" className="text-sm">Unavailable</Badge>
          </div>
        )}
      </div>
      
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">
              {language === "ar" ? room.name_ar : room.name_en}
            </CardTitle>
            <div className="flex items-center gap-2 mt-1">
              <MapPin className="h-3 w-3 text-gray-500" />
              <span className="text-xs text-gray-500">
                {language === "ar" ? room.locationAr : room.location}
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">EGP {room.price}</div>
            <div className="text-xs text-gray-500">{formatDuration(room.duration)}</div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600 line-clamp-2">
          {language === "ar" ? room.description_ar : room.description_en}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>{room.capacity} people</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{room.operatingHours.start} - {room.operatingHours.end}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">Size:</span>
            <span className="font-medium">{language === "ar" ? room.sizeAr : room.size}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">Min. Advance:</span>
            <span className="font-medium">{room.bookingRules.minAdvanceHours}h</span>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-medium text-gray-700">Key Amenities:</h4>
          <div className="flex flex-wrap gap-1">
            {room.amenities.slice(0, 4).map((amenity, index) => (
              <Badge key={index} variant="outline" className="text-xs flex items-center gap-1">
                {getAmenityIcon(amenity)}
                <span className="truncate max-w-20">{amenity}</span>
              </Badge>
            ))}
            {room.amenities.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{room.amenities.length - 4} more
              </Badge>
            )}
          </div>
        </div>

        <div className="pt-2">
          <Button
            onClick={() => onReserve(room)}
            disabled={!room.is_available}
            className="w-full flex items-center gap-2"
            size="sm"
          >
            <Calendar className="h-4 w-4" />
            {room.is_available ? "Book Now" : "Unavailable"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
