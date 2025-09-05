export interface Room {
  id: string
  name: string
  nameAr: string
  capacity: number
  description: string
  descriptionAr: string
  priceFullDay: number
  priceHalfDay: number
  image: string
  amenities: string[]
  amenitiesAr: string[]
}

export const roomsData: Room[] = [
  {
    id: "room-1",
    name: "Executive Lounge",
    nameAr: "صالة تنفيذية",
    capacity: 8,
    description:
      "Elegant space with brick walls and modern furniture, perfect for business meetings and private gatherings",
    descriptionAr: "مساحة أنيقة مع جدران من الطوب وأثاث عصري، مثالية للاجتماعات التجارية والتجمعات الخاصة",
    priceFullDay: 500,
    priceHalfDay: 300,
    image: "/assets/rooms/room1.jpeg",
    amenities: ["Free WiFi", "TV Screen", "Air Conditioning", "Coffee Service", "Whiteboard"],
    amenitiesAr: ["واي فاي مجاني", "شاشة تلفزيون", "تكييف هواء", "خدمة القهوة", "لوح أبيض"],
  },
  {
    id: "room-2",
    name: "Cozy Corner",
    nameAr: "الركن المريح",
    capacity: 4,
    description:
      "Intimate setting with comfortable seating and natural lighting, ideal for small team meetings or casual discussions",
    descriptionAr: "بيئة حميمة مع مقاعد مريحة وإضاءة طبيعية، مثالية لاجتماعات الفرق الصغيرة أو المناقشات غير الرسمية",
    priceFullDay: 350,
    priceHalfDay: 200,
    image: "/assets/rooms/room2.jpeg",
    amenities: ["Free WiFi", "Natural Light", "Air Conditioning", "Coffee Service", "Bookshelf"],
    amenitiesAr: ["واي فاي مجاني", "إضاءة طبيعية", "تكييف هواء", "خدمة القهوة", "رف كتب"],
  },
  {
    id: "room-3",
    name: "Creative Studio",
    nameAr: "الاستوديو الإبداعي",
    capacity: 12,
    description:
      "Spacious room designed for brainstorming sessions and creative workshops with flexible seating arrangements",
    descriptionAr: "غرفة واسعة مصممة لجلسات العصف الذهني وورش العمل الإبداعية مع ترتيبات مقاعد مرنة",
    priceFullDay: 650,
    priceHalfDay: 400,
    image: "/modern-creative-meeting-room-with-flexible-seating.jpg",
    amenities: ["Free WiFi", "Projector", "Sound System", "Air Conditioning", "Movable Furniture", "Coffee Service"],
    amenitiesAr: ["واي فاي مجاني", "جهاز عرض", "نظام صوتي", "تكييف هواء", "أثاث متحرك", "خدمة القهوة"],
  },
  {
    id: "room-4",
    name: "Private Booth",
    nameAr: "الكشك الخاص",
    capacity: 2,
    description: "Perfect for one-on-one meetings, interviews, or intimate conversations in a quiet environment",
    descriptionAr: "مثالي للاجتماعات الفردية والمقابلات أو المحادثات الحميمة في بيئة هادئة",
    priceFullDay: 250,
    priceHalfDay: 150,
    image: "/small-private-meeting-booth-with-two-chairs.jpg",
    amenities: ["Free WiFi", "Privacy Screen", "Air Conditioning", "Coffee Service"],
    amenitiesAr: ["واي فاي مجاني", "شاشة خصوصية", "تكييف هواء", "خدمة القهوة"],
  },
]

export type ReservationDuration = "full-day" | "half-day"
export type HalfDayPeriod = "first-half" | "second-half"

export interface ReservationFormData {
  firstName: string
  lastName: string
  phone: string
  date: string
  duration: ReservationDuration
  halfDayPeriod?: HalfDayPeriod
  notes: string
}
