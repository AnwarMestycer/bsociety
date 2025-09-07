"use client"

import { useState, useMemo } from "react"
import { RoomCard } from "@/components/reservation/room-card"
import { ReservationModal } from "@/components/reservation/reservation-modal"
import { roomsData } from "@/lib/data/rooms-data"
import type { Room, ReservationFormData } from "@/lib/data/rooms-data"
import { useToast } from "@/hooks/use-toast"
import { useLocale, useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, Users, MapPin, Wifi, Coffee, Monitor, Calendar, Filter, Search } from "lucide-react"

export default function ReservationPage() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [capacityFilter, setCapacityFilter] = useState("all")
  const [priceFilter, setPriceFilter] = useState("all")
  const [availabilityFilter, setAvailabilityFilter] = useState("all")
  
  const { toast } = useToast()
  const language = useLocale()
  const t = useTranslations("reservation")

  const filteredRooms = useMemo(() => {
    let filtered = roomsData

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (room) =>
          room.name_en.toLowerCase().includes(query) ||
          room.name_ar.includes(query) ||
          room.description_en.toLowerCase().includes(query) ||
          room.description_ar.includes(query) ||
          room.amenities.some(amenity => amenity.toLowerCase().includes(query))
      )
    }

    // Capacity filter
    if (capacityFilter !== "all") {
      const capacity = parseInt(capacityFilter)
      filtered = filtered.filter((room) => room.capacity >= capacity)
    }

    // Price filter
    if (priceFilter !== "all") {
      const [min, max] = priceFilter.split("-").map(Number)
      if (max) {
        filtered = filtered.filter((room) => room.price >= min && room.price <= max)
      } else {
        filtered = filtered.filter((room) => room.price >= min)
      }
    }

    // Availability filter
    if (availabilityFilter !== "all") {
      filtered = filtered.filter((room) => 
        availabilityFilter === "available" ? room.is_available : !room.is_available
      )
    }

    return filtered
  }, [searchQuery, capacityFilter, priceFilter, availabilityFilter])

  const handleReserve = (room: Room) => {
    setSelectedRoom(room)
    setIsModalOpen(true)
  }

  const handleSubmitReservation = async (data: ReservationFormData & { roomId: string }) => {
    try {
      // Here you would typically send to Supabase
      console.log("Reservation submitted:", data)

      toast({
        title: t("form.success"),
        description: `${selectedRoom?.name_en} reserved for ${data.date}`,
      })

      setIsModalOpen(false)
      setSelectedRoom(null)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit reservation. Please try again.",
        variant: "destructive"
      })
    }
  }

  const getCapacityColor = (capacity: number) => {
    if (capacity <= 4) return "bg-green-100 text-green-800"
    if (capacity <= 8) return "bg-blue-100 text-blue-800"
    if (capacity <= 12) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {t("description")}
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter Rooms
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search rooms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Capacity</label>
              <Select value={capacityFilter} onValueChange={setCapacityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Select capacity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Capacities</SelectItem>
                  <SelectItem value="2">2+ people</SelectItem>
                  <SelectItem value="4">4+ people</SelectItem>
                  <SelectItem value="8">8+ people</SelectItem>
                  <SelectItem value="12">12+ people</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Price Range</label>
              <Select value={priceFilter} onValueChange={setPriceFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Select price range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="0-200">EGP 0 - 200</SelectItem>
                  <SelectItem value="200-400">EGP 200 - 400</SelectItem>
                  <SelectItem value="400-600">EGP 400 - 600</SelectItem>
                  <SelectItem value="600-1000">EGP 600 - 1000</SelectItem>
                  <SelectItem value="1000">EGP 1000+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Availability</label>
              <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Select availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Rooms</SelectItem>
                  <SelectItem value="available">Available Only</SelectItem>
                  <SelectItem value="unavailable">Unavailable</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {filteredRooms.length} of {roomsData.length} rooms
        </p>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {filteredRooms.map((room) => (
          <RoomCard key={room.id} room={room} onReserve={handleReserve} />
        ))}
      </div>

      {/* No Results */}
      {filteredRooms.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Calendar className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No Rooms Found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your filters to see more options.</p>
            <Button onClick={() => {
              setSearchQuery("")
              setCapacityFilter("all")
              setPriceFilter("all")
              setAvailabilityFilter("all")
            }}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Info Section */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Operating Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Daily: 9:00 AM - 9:00 PM
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Extended hours available for special events
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Booking Policy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Free cancellation up to 24 hours before reservation
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Minimum 2 hours advance booking required
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Coffee className="h-5 w-5" />
              Included Services
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Free WiFi</Badge>
              <Badge variant="secondary">Coffee Service</Badge>
              <Badge variant="secondary">Air Conditioning</Badge>
              <Badge variant="secondary">Tech Support</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reservation Modal */}
      <ReservationModal
        room={selectedRoom}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedRoom(null)
        }}
        onSubmit={handleSubmitReservation}
      />
    </div>
  )
}
