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

export const roomsData: Room[] = [
  {
    id: "room-1",
    name_en: "Executive Lounge",
    name_ar: "الصالة التنفيذية",
    capacity: 8,
    duration: "full_day",
    price: 500,
    image: "/assets/rooms/room1.jpeg",
    description_en: "Elegant space with brick walls and modern furniture, perfect for business meetings and private gatherings. Features premium seating and professional ambiance.",
    description_ar: "مساحة أنيقة مع جدران من الطوب وأثاث عصري، مثالية للاجتماعات التجارية والتجمعات الخاصة. تتميز بمقاعد فاخرة وأجواء مهنية.",
    amenities: ["Free WiFi", "TV Screen", "Air Conditioning", "Coffee Service", "Whiteboard", "Sound System"],
    is_available: true,
    location: "Second Floor",
    locationAr: "الطابق الثاني",
    size: "45 sqm",
    sizeAr: "45 متر مربع",
    features: ["Premium Seating", "Natural Lighting", "Soundproof", "Climate Control"],
    featuresAr: ["مقاعد فاخرة", "إضاءة طبيعية", "عازل للصوت", "تحكم في المناخ"],
    bookingRules: {
      minAdvanceHours: 2,
      maxAdvanceDays: 30,
      cancellationHours: 24
    },
    operatingHours: {
      start: "09:00",
      end: "21:00",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    }
  },
  {
    id: "room-2",
    name_en: "Cozy Corner",
    name_ar: "الركن المريح",
    capacity: 4,
    duration: "half_day",
    price: 200,
    image: "/assets/rooms/room2.jpeg",
    description_en: "Intimate setting with comfortable seating and natural lighting, ideal for small team meetings or casual discussions. Perfect for creative brainstorming sessions.",
    description_ar: "بيئة حميمة مع مقاعد مريحة وإضاءة طبيعية، مثالية لاجتماعات الفرق الصغيرة أو المناقشات غير الرسمية. مثالية لجلسات العصف الذهني الإبداعية.",
    amenities: ["Free WiFi", "Natural Light", "Air Conditioning", "Coffee Service", "Bookshelf", "Charging Stations"],
    is_available: true,
    location: "Ground Floor",
    locationAr: "الطابق الأرضي",
    size: "25 sqm",
    sizeAr: "25 متر مربع",
    features: ["Comfortable Seating", "Natural Light", "Quiet Environment", "Flexible Layout"],
    featuresAr: ["مقاعد مريحة", "إضاءة طبيعية", "بيئة هادئة", "تخطيط مرن"],
    bookingRules: {
      minAdvanceHours: 1,
      maxAdvanceDays: 14,
      cancellationHours: 12
    },
    operatingHours: {
      start: "08:00",
      end: "22:00",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    }
  },
  {
    id: "room-3",
    name_en: "Creative Studio",
    name_ar: "الاستوديو الإبداعي",
    capacity: 12,
    duration: "full_day",
    price: 650,
    image: "/assets/rooms/room3.jpeg",
    description_en: "Spacious room designed for brainstorming sessions and creative workshops with flexible seating arrangements. Equipped with advanced presentation technology.",
    description_ar: "غرفة واسعة مصممة لجلسات العصف الذهني وورش العمل الإبداعية مع ترتيبات مقاعد مرنة. مجهزة بتقنية عرض متقدمة.",
    amenities: ["Free WiFi", "Projector", "Sound System", "Air Conditioning", "Movable Furniture", "Coffee Service", "Whiteboard", "Video Conferencing"],
    is_available: true,
    location: "Third Floor",
    locationAr: "الطابق الثالث",
    size: "80 sqm",
    sizeAr: "80 متر مربع",
    features: ["Flexible Seating", "Advanced AV", "Large Space", "Creative Environment"],
    featuresAr: ["مقاعد مرنة", "صوتيات متقدمة", "مساحة كبيرة", "بيئة إبداعية"],
    bookingRules: {
      minAdvanceHours: 4,
      maxAdvanceDays: 60,
      cancellationHours: 48
    },
    operatingHours: {
      start: "09:00",
      end: "20:00",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    }
  },
  {
    id: "room-4",
    name_en: "Private Booth",
    name_ar: "الكشك الخاص",
    capacity: 2,
    duration: "half_day",
    price: 150,
    image: "/assets/rooms/room4.jpeg",
    description_en: "Perfect for one-on-one meetings, interviews, or intimate conversations in a quiet environment. Ensures complete privacy and focus.",
    description_ar: "مثالي للاجتماعات الفردية والمقابلات أو المحادثات الحميمة في بيئة هادئة. يضمن الخصوصية الكاملة والتركيز.",
    amenities: ["Free WiFi", "Privacy Screen", "Air Conditioning", "Coffee Service", "Charging Station"],
    is_available: true,
    location: "Ground Floor",
    locationAr: "الطابق الأرضي",
    size: "15 sqm",
    sizeAr: "15 متر مربع",
    features: ["Complete Privacy", "Quiet Environment", "Professional Setup", "Comfortable Seating"],
    featuresAr: ["خصوصية كاملة", "بيئة هادئة", "إعداد مهني", "مقاعد مريحة"],
    bookingRules: {
      minAdvanceHours: 1,
      maxAdvanceDays: 7,
      cancellationHours: 6
    },
    operatingHours: {
      start: "08:00",
      end: "23:00",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    }
  },
  {
    id: "room-5",
    name_en: "Conference Hall",
    name_ar: "قاعة المؤتمرات",
    capacity: 20,
    duration: "full_day",
    price: 1200,
    image: "/assets/rooms/room5.jpeg",
    description_en: "Large conference hall perfect for corporate events, presentations, and large group meetings. Features state-of-the-art presentation equipment.",
    description_ar: "قاعة مؤتمرات كبيرة مثالية للفعاليات المؤسسية والعروض التقديمية واجتماعات المجموعات الكبيرة. تتميز بمعدات عرض حديثة.",
    amenities: ["Free WiFi", "Large Screen", "Sound System", "Air Conditioning", "Coffee Service", "Microphones", "Video Conferencing", "Stage"],
    is_available: true,
    location: "First Floor",
    locationAr: "الطابق الأول",
    size: "120 sqm",
    sizeAr: "120 متر مربع",
    features: ["Large Capacity", "Professional AV", "Stage Area", "Climate Control"],
    featuresAr: ["سعة كبيرة", "صوتيات مهنية", "منطقة مسرح", "تحكم في المناخ"],
    bookingRules: {
      minAdvanceHours: 24,
      maxAdvanceDays: 90,
      cancellationHours: 72
    },
    operatingHours: {
      start: "08:00",
      end: "18:00",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
    }
  },
  {
    id: "room-6",
    name_en: "Meeting Pod",
    name_ar: "كبسولة الاجتماعات",
    capacity: 6,
    duration: "half_day",
    price: 300,
    image: "/assets/rooms/room6.jpeg",
    description_en: "Modern meeting pod with glass walls and contemporary design. Perfect for team meetings and collaborative work sessions.",
    description_ar: "كبسولة اجتماعات حديثة مع جدران زجاجية وتصميم معاصر. مثالية لاجتماعات الفريق وجلسات العمل التعاوني.",
    amenities: ["Free WiFi", "Glass Walls", "Air Conditioning", "Coffee Service", "Whiteboard", "Charging Stations"],
    is_available: true,
    location: "Second Floor",
    locationAr: "الطابق الثاني",
    size: "30 sqm",
    sizeAr: "30 متر مربع",
    features: ["Modern Design", "Natural Light", "Collaborative Space", "Tech-Enabled"],
    featuresAr: ["تصميم حديث", "إضاءة طبيعية", "مساحة تعاونية", "مجهزة تقنياً"],
    bookingRules: {
      minAdvanceHours: 2,
      maxAdvanceDays: 21,
      cancellationHours: 12
    },
    operatingHours: {
      start: "09:00",
      end: "21:00",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    }
  }
]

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
