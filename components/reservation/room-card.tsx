"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Room } from "@/lib/services/supabase-service"
import { Users, Clock } from "lucide-react"

interface RoomCardProps {
  room: Room
  onReserve: (room: Room) => void
  language?: "en" | "ar" | string
}

export function RoomCard({ room, onReserve, language = "en" }: RoomCardProps) {
  const displayName = language === "ar" ? room.name_ar : room.name_en
  const displayDescription = language === "ar" ? room.description_ar : room.description_en
  const displayAmenities = language === "ar" ? room.amenities_ar : room.amenities_en

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={room.image_url || "/placeholder.svg"}
          alt={displayName}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-2 left-2 bg-background/90 text-foreground">
          <Users className="w-3 h-3 mr-1" />
          {room.capacity} {language === "ar" ? "أشخاص" : "people"}
        </Badge>
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-xl text-balance">{displayName}</CardTitle>
        <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{displayDescription}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Pricing */}
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">{language === "ar" ? "يوم كامل" : "Full Day"}</span>
              <span className="font-bold text-primary">{room.price_full_day} EGP</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">{language === "ar" ? "نصف يوم" : "Half Day"}</span>
              <span className="font-bold text-primary">{room.price_half_day} EGP</span>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">{language === "ar" ? "المرافق" : "Amenities"}</h4>
          <div className="flex flex-wrap gap-1">
            {displayAmenities?.slice(0, 3).map((amenity, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {amenity}
              </Badge>
            ))}
            {displayAmenities?.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{displayAmenities.length - 3} {language === "ar" ? "المزيد" : "more"}
              </Badge>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button onClick={() => onReserve(room)} className="w-full bg-primary hover:bg-primary/90">
          {language === "ar" ? "احجز الآن" : "Reserve Now"}
        </Button>
      </CardFooter>
    </Card>
  )
}
