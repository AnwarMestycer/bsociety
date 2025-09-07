"use client";

import { useState, useEffect } from "react";
import { RoomCard } from "@/components/reservation/room-card";
import { ReservationModal } from "@/components/reservation/reservation-modal";
import { getRooms, type Room } from "@/lib/services/supabase-service";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "next-intl";

interface ReservationFormData {
  firstName: string;
  lastName: string;
  phone: string;
  date: string;
  duration: "full_day" | "half_day";
  halfDayPeriod?: "first_half" | "second_half";
  notes: string;
  timePeriod: "first_half" | "second_half";
  email: string;
}

export default function ReservationPage() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const language =  useLocale(); // This will be dynamic with i18n later

  useEffect(() => {
    async function fetchRooms() {
      try {
        setLoading(true);
        const roomsData = await getRooms();
        setRooms(roomsData);
      } catch (err) {
        console.error("Error fetching rooms:", err);
        setError("Failed to load rooms data");
      } finally {
        setLoading(false);
      }
    }

    fetchRooms();
  }, []);

  const handleReserve = (room: Room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const handleSubmitReservation = async (
    data: ReservationFormData & { roomId: string }
  ) => {
    try {
      const supabase = createClient();

      const reservationData = {
        room_id: data.roomId,
        email: data.email,
        first_name: data.firstName,
        last_name: data.lastName,
        phone: data.phone,
        reservation_date: data.date,
        date: data.date,
        time_period: data.timePeriod || null,
        notes: data.notes || null,
        total_price:
          data.timePeriod === "first_half" || data.timePeriod === "second_half"
            ? selectedRoom?.price_half_day
            : selectedRoom?.price_full_day,
        status: "pending",
      };
      const { error } = await supabase
        .from("reservations")
        .insert([reservationData]);
      if (error) {
        console.error("Error creating reservation:", error);
        toast({
          title: language === "ar" ? "خطأ في الحجز" : "Reservation Error",
          description:
            language === "ar"
              ? "فشل في إنشاء الحجز. حاول مرة أخرى."
              : "Failed to create reservation. Please try again.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: language === "ar" ? "تم تأكيد الحجز" : "Reservation Confirmed",
        description:
          language === "ar"
            ? `تم حجز ${selectedRoom?.name_ar} بنجاح لتاريخ ${data.date}`
            : `Successfully reserved ${selectedRoom?.name_en} for ${data.date}`,
      });

      setIsModalOpen(false);
      setSelectedRoom(null);
    } catch (error) {
      console.error("Error submitting reservation:", error);
      toast({
        title: language === "ar" ? "خطأ في الحجز" : "Reservation Error",
        description:
          language === "ar"
            ? "فشل في إنشاء الحجز. حاول مرة أخرى."
            : "Failed to create reservation. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="ml-2">Loading rooms...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <p className="text-lg text-red-500 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Try Again
          </button>
        </div>
      </div>
    );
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
        {rooms.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            onReserve={handleReserve}
            language={language}
          />
        ))}
      </div>

      {/* Info Section */}
      <div className="bg-muted rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">
          {language === "ar" ? "معلومات مهمة" : "Important Information"}
        </h2>
        <div className="grid md:grid-cols-3 gap-6 text-sm text-muted-foreground">
          <div>
            <h3 className="font-semibold text-foreground mb-2">
              {language === "ar" ? "ساعات العمل" : "Operating Hours"}
            </h3>
            <p>
              {language === "ar"
                ? "يومياً: 9:00 ص - 7:00 م"
                : "Daily: 9:00 AM - 7:00 PM"}
            </p>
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
              {language === "ar"
                ? "واي فاي مجاني، خدمة القهوة، تكييف"
                : "Free WiFi, coffee service, air conditioning"}
            </p>
          </div>
        </div>
      </div>

      {/* Reservation Modal */}
      <ReservationModal
        room={selectedRoom}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedRoom(null);
        }}
        onSubmit={handleSubmitReservation}
        language={language}
      />
    </div>
  );
}
