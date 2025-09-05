import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ReservationStatusSelect } from "@/components/admin/reservation-status-select"

export default async function ReservationsPage() {
  const supabase = await createClient()

  const { data: reservations, error } = await supabase
    .from("reservations")
    .select(`
      *,
      rooms (name_en, name_ar)
    `)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching reservations:", error)
    return <div>Error loading reservations</div>
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Reservations Management</h1>
        <p className="text-gray-600">Manage room reservations and update their status</p>
      </div>

      <div className="grid gap-6">
        {reservations?.map((reservation) => (
          <Card key={reservation.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">
                    {(reservation.rooms as any)?.name_en} - {reservation.duration.replace("_", " ")}
                  </CardTitle>
                  <p className="text-sm text-gray-600">
                    {reservation.first_name} {reservation.last_name} • {reservation.phone}
                  </p>
                  <p className="text-sm text-gray-600">
                    Date: {new Date(reservation.reservation_date).toLocaleDateString()}
                  </p>
                  {reservation.time_period && (
                    <p className="text-sm text-gray-600">Time: {reservation.time_period.replace("_", " ")}</p>
                  )}
                </div>
                <div className="text-right">
                  <Badge className={getStatusColor(reservation.status)}>{reservation.status}</Badge>
                  <p className="text-lg font-bold mt-2">EGP {reservation.total_price}</p>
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
              <ReservationStatusSelect reservationId={reservation.id} currentStatus={reservation.status} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
