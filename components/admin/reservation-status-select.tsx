"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface ReservationStatusSelectProps {
  reservationId: string;
  currentStatus: string;
onStatusUpdated: (newStatus: string) => void;
}

export function ReservationStatusSelect({
  reservationId,
  currentStatus,
  onStatusUpdated
}: ReservationStatusSelectProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleStatusChange = async (newStatus: string) => {
    if (newStatus === currentStatus) return;
    setIsUpdating(true);
    try {
      console.log(
        `Updating reservation ${reservationId} from ${currentStatus} to ${newStatus}`
      );

            const { error } = await supabase.from("reservations").update({ status: newStatus }).eq("id", reservationId)


      if (error) {
        throw error;
      }
      onStatusUpdated?.(newStatus, reservationId)
    } catch (error) {
      console.error("Error updating reservation status:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Select
      value={currentStatus}
      onValueChange={handleStatusChange}
      disabled={isUpdating}
    >
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="pending">Pending</SelectItem>
        <SelectItem value="confirmed">Confirmed</SelectItem>
        <SelectItem value="completed">Completed</SelectItem>
        <SelectItem value="cancelled">Cancelled</SelectItem>
      </SelectContent>
    </Select>
  );
}
