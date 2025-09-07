"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ReservationStatusSelect } from "@/components/admin/reservation-status-select";
import { Calendar, Building, Clock, Users } from "lucide-react";

interface Reservation {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  reservation_date: string;
  time_period?: string;
  status: string;
  total_price: number;
  notes?: string;
  created_at: string;
  rooms?: {
    name_en: string;
  };
}

export default function ReservationsPage() {
  const supabase = createClient();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("reservations")
      .select(
        `*, 
        rooms(name_en)
      `
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching reservations:", error);
      setReservations([]);
    } else {
      setReservations(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchReservations();

    // 🔄 Realtime subscription for live updates
    const channel = supabase
      .channel("reservations-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "reservations" },
        () => {
          fetchReservations();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  const handleUdateReservationStatus = async (
    newStatus: string,
    reservationId: string
  ) => {
    setReservations((prev) =>
      prev.map((reservation) =>
        reservation.id === reservationId
          ? { ...reservation, status: newStatus }
          : reservation
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Reservations Management</h1>
        <p className="text-gray-600">
          Manage room reservations and update their status
        </p>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading reservations...</p>
      ) : reservations.length > 0 ? (
        <div className="grid gap-6">
          {reservations.map((reservation) => (
            <Card key={reservation.id} className="border-0 shadow-sm">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">
                      {reservation.rooms?.name_en} –{" "}
                      {reservation.reservation_date?.replace("_", " ")}
                    </CardTitle>
                    <p className="text-sm text-gray-600">
                      {reservation.first_name} {reservation.last_name} •{" "}
                      {reservation.phone}
                    </p>
                    <p className="text-sm text-gray-600">
                      Date:{" "}
                      {new Date(
                        reservation.reservation_date
                      ).toLocaleDateString()}
                    </p>
                    {reservation.time_period && (
                      <p className="text-sm text-gray-600">
                        Time: {reservation.time_period.replace("_", " ")}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <Badge className={getStatusColor(reservation.status)}>
                      {reservation.status}
                    </Badge>
                    <p className="text-lg font-bold mt-2">
                      EGP {reservation.total_price}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {reservation.notes && (
                  <div className="mb-4">
                    <h4 className="font-medium text-sm">Notes:</h4>
                    <p className="text-sm text-gray-600">{reservation.notes}</p>
                  </div>
                )}
                <ReservationStatusSelect
                  reservationId={reservation.id}
                  currentStatus={reservation.status}
                  onStatusUpdated={handleUdateReservationStatus}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-16 border-0 shadow-sm">
          <CardContent>
            <Calendar className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              No Reservations Found
            </h3>
            <p className="text-gray-500 mb-4">
              Room reservations will appear here when customers book them.
            </p>
            <div className="flex justify-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4" />
                <span>Room bookings</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>Customer details</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Time slots</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
