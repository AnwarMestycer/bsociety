"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Calendar, Clock, Users, MapPin } from "lucide-react"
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

interface ReservationModalProps {
  room: Room
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
}

export function ReservationModal({ room, isOpen, onClose, onSubmit }: ReservationModalProps) {
  const language = useLocale()
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    date: "",
    timePeriod: "",
    notes: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      roomId: room.id,
      totalPrice: room.price,
    })
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Book {language === "ar" ? room.name_ar : room.name_en}
          </DialogTitle>
          <DialogDescription>
            Fill in your details to reserve this room
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="date">Reservation Date</Label>
            <Input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleInputChange}
              required
            />
          </div>

          <div>
            <Label>Time Period</Label>
            <RadioGroup
              value={formData.timePeriod}
              onValueChange={(value) => setFormData(prev => ({ ...prev, timePeriod: value }))}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="first_half" id="first_half" />
                <Label htmlFor="first_half">First Half (9 AM - 2 PM)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="second_half" id="second_half" />
                <Label htmlFor="second_half">Second Half (2 PM - 9 PM)</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label htmlFor="notes">Special Notes (Optional)</Label>
            <Textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="Any special requirements or notes..."
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Reservation Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>Room:</span>
                <span>{language === "ar" ? room.name_ar : room.name_en}</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span>{room.duration.replace("_", " ")}</span>
              </div>
              <div className="flex justify-between">
                <span>Capacity:</span>
                <span>{room.capacity} people</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total Price:</span>
                <span>EGP {room.price}</span>
              </div>
            </CardContent>
          </Card>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Confirm Reservation
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
