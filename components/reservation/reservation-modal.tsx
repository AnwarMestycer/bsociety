"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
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
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Users, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Room, ReservationFormData, ReservationDuration, HalfDayPeriod } from "@/lib/data/rooms-data"

interface ReservationModalProps {
  room: Room | null
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: ReservationFormData & { roomId: string }) => void
  language?: "en" | "ar"
}

export function ReservationModal({ room, isOpen, onClose, onSubmit, language = "en" }: ReservationModalProps) {
  const [formData, setFormData] = useState<ReservationFormData>({
    firstName: "",
    lastName: "",
    phone: "",
    date: "",
    duration: "full-day",
    halfDayPeriod: undefined,
    notes: "",
  })
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [errors, setErrors] = useState<Partial<ReservationFormData>>({})

  const validateForm = (): boolean => {
    const newErrors: Partial<ReservationFormData> = {}

    if (!formData.firstName.trim()) {
      newErrors.firstName = language === "ar" ? "الاسم الأول مطلوب" : "First name is required"
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = language === "ar" ? "اسم العائلة مطلوب" : "Last name is required"
    }
    if (!formData.phone.trim()) {
      newErrors.phone = language === "ar" ? "رقم الهاتف مطلوب" : "Phone number is required"
    }
    if (!formData.date) {
      newErrors.date = language === "ar" ? "تاريخ الحجز مطلوب" : "Reservation date is required"
    }
    if (formData.duration === "half-day" && !formData.halfDayPeriod) {
      newErrors.halfDayPeriod = language === "ar" ? "يرجى اختيار فترة نصف اليوم" : "Please select half-day period"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!room || !validateForm()) return

    onSubmit({
      ...formData,
      roomId: room.id,
    })

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      date: "",
      duration: "full-day",
      halfDayPeriod: undefined,
      notes: "",
    })
    setSelectedDate(undefined)
    setErrors({})
    onClose()
  }

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date)
    setFormData((prev) => ({
      ...prev,
      date: date ? format(date, "yyyy-MM-dd") : "",
    }))
  }

  const handleDurationChange = (duration: ReservationDuration) => {
    setFormData((prev) => ({
      ...prev,
      duration,
      halfDayPeriod: duration === "full-day" ? undefined : prev.halfDayPeriod,
    }))
  }

  if (!room) return null

  const displayName = language === "ar" ? room.nameAr : room.name
  const currentPrice = formData.duration === "full-day" ? room.priceFullDay : room.priceHalfDay

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {language === "ar" ? "احجز" : "Reserve"} {displayName}
          </DialogTitle>
          <DialogDescription className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {room.capacity} {language === "ar" ? "أشخاص" : "people"}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {currentPrice} EGP
            </span>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">{language === "ar" ? "الاسم الأول" : "First Name"} *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                placeholder={language === "ar" ? "أدخل الاسم الأول" : "Enter first name"}
                className={errors.firstName ? "border-destructive" : ""}
              />
              {errors.firstName && <p className="text-xs text-destructive">{errors.firstName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">{language === "ar" ? "اسم العائلة" : "Last Name"} *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                placeholder={language === "ar" ? "أدخل اسم العائلة" : "Enter last name"}
                className={errors.lastName ? "border-destructive" : ""}
              />
              {errors.lastName && <p className="text-xs text-destructive">{errors.lastName}</p>}
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">{language === "ar" ? "رقم الهاتف" : "Phone Number"} *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
              placeholder={language === "ar" ? "أدخل رقم الهاتف" : "Enter phone number"}
              className={errors.phone ? "border-destructive" : ""}
            />
            {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label>{language === "ar" ? "تاريخ الحجز" : "Reservation Date"} *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !selectedDate && "text-muted-foreground",
                    errors.date && "border-destructive",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? (
                    format(selectedDate, "PPP")
                  ) : (
                    <span>{language === "ar" ? "اختر التاريخ" : "Pick a date"}</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleDateSelect}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            {errors.date && <p className="text-xs text-destructive">{errors.date}</p>}
          </div>

          {/* Duration */}
          <div className="space-y-3">
            <Label>{language === "ar" ? "المدة" : "Duration"} *</Label>
            <RadioGroup value={formData.duration} onValueChange={handleDurationChange}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="full-day" id="full-day" />
                <Label htmlFor="full-day" className="flex items-center gap-2">
                  {language === "ar" ? "يوم كامل" : "Full Day"}
                  <span className="text-sm text-muted-foreground">({room.priceFullDay} EGP)</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="half-day" id="half-day" />
                <Label htmlFor="half-day" className="flex items-center gap-2">
                  {language === "ar" ? "نصف يوم" : "Half Day"}
                  <span className="text-sm text-muted-foreground">({room.priceHalfDay} EGP)</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Half Day Period */}
          {formData.duration === "half-day" && (
            <div className="space-y-3">
              <Label>{language === "ar" ? "فترة نصف اليوم" : "Half Day Period"} *</Label>
              <RadioGroup
                value={formData.halfDayPeriod || ""}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, halfDayPeriod: value as HalfDayPeriod }))}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="first-half" id="first-half" />
                  <Label htmlFor="first-half">
                    {language === "ar" ? "النصف الأول (9:00 ص - 2:00 م)" : "First Half (9:00 AM - 2:00 PM)"}
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="second-half" id="second-half" />
                  <Label htmlFor="second-half">
                    {language === "ar" ? "النصف الثاني (2:00 م - 7:00 م)" : "Second Half (2:00 PM - 7:00 PM)"}
                  </Label>
                </div>
              </RadioGroup>
              {errors.halfDayPeriod && <p className="text-xs text-destructive">{errors.halfDayPeriod}</p>}
            </div>
          )}

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">
              {language === "ar" ? "ملاحظات" : "Notes"} ({language === "ar" ? "اختياري" : "Optional"})
            </Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder={language === "ar" ? "أي متطلبات خاصة أو ملاحظات..." : "Any special requirements or notes..."}
              rows={3}
            />
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              {language === "ar" ? "إلغاء" : "Cancel"}
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              {language === "ar" ? "تأكيد الحجز" : "Confirm Reservation"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
