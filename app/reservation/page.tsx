"use client"

import { useState } from "react"
import { RoomCard } from "@/components/reservation/room-card"
import { ReservationModal } from "@/components/reservation/reservation-modal"
import { roomsData } from "@/lib/data/rooms-data"
import type { Room, ReservationFormData } from "@/lib/data/rooms-data"
import { useToast } from "@/hooks/use-toast"
import { useLocale } from "next-intl"

export default function ReservationPage() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { toast } = useToast()
  const language = useLocale() // This will be dynamic with i18n later

  const handleReserve = (room: Room) => {
    setSelectedRoom(room)
    setIsModalOpen(true)
  }

  const handleSubmitReservation = (data: ReservationFormData & { roomId: string }) => {
    // For now, just show a success message
    // In Phase 2, this will be sent to Supabase
    console.log("Reservation submitted:", data)

    toast({
      title: language === "ar" ? "تم تأكيد الحجز" : "Reservation Confirmed",
      description:
        language === "ar"
          ? `تم حجز ${selectedRoom?.nameAr} بنجاح لتاريخ ${data.date}`
          : `Successfully reserved ${selectedRoom?.name} for ${data.date}`,
    })

    setIsModalOpen(false)
    setSelectedRoom(null)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
          {language === "ar" ? "احجز مساحتك" : "Reserve Your Space"}
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {language === "ar"
            ? "اختر من مجموعة متنوعة من المساحات المصممة للاجتماعات والفعاليات والعمل المنتج"
            : "Choose from our variety of thoughtfully designed spaces for meetings, events, and productive work"}
        </p>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {roomsData.map((room) => (
          <RoomCard key={room.id} room={room} onReserve={handleReserve} language={language} />
        ))}
      </div>

      {/* Info Section */}
      <div className="bg-muted rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">{language === "ar" ? "معلومات مهمة" : "Important Information"}</h2>
        <div className="grid md:grid-cols-3 gap-6 text-sm text-muted-foreground">
          <div>
            <h3 className="font-semibold text-foreground mb-2">
              {language === "ar" ? "ساعات العمل" : "Operating Hours"}
            </h3>
            <p>{language === "ar" ? "يومياً: 9:00 ص - 7:00 م" : "Daily: 9:00 AM - 7:00 PM"}</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-2">
              {language === "ar" ? "سياسة الإلغاء" : "Cancellation Policy"}
            </h3>
            <p>
              {language === "ar"
                ? "إلغاء مجاني حتى 24 ساعة قبل الحجز"
                : "Free cancellation up to 24 hours before reservation"}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-2">
              {language === "ar" ? "خدمات مشمولة" : "Included Services"}
            </h3>
            <p>
              {language === "ar" ? "واي فاي مجاني، خدمة القهوة، تكييف" : "Free WiFi, coffee service, air conditioning"}
            </p>
          </div>
        </div>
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
        language={language}
      />
    </div>
  )
}
