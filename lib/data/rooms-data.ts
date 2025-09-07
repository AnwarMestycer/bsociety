export interface Room {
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
  featuresAr: string[],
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

export type ReservationDuration = "full_day" | "half_day"
export type HalfDayPeriod = "first_half" | "second_half"

export interface ReservationFormData {
  firstName: string
  lastName: string
  phone: string
  email: string
  date: string
  timePeriod: HalfDayPeriod
  notes: string
  specialRequests: string
  attendees: number
}

export interface BookingRule {
  minAdvanceHours: number
  maxAdvanceDays: number
  cancellationHours: number
}

export interface OperatingHours {
  start: string
  end: string
  days: string[]
}
