"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Calendar, Wifi, Coffee, Monitor, AlertCircle } from "lucide-react";
import { useLocale } from "next-intl";

interface Room {
  id: string;
  name_en: string;
  name_ar: string;
  capacity: number;
  duration: string;
  price: number;
  image: string;
  description_en: string;
  description_ar: string;
  amenities: string[];
  is_available: boolean;
  location: string;
  locationAr: string;
  size: string;
  sizeAr: string;
  features: string[];
  featuresAr: string[];
  bookingRules: {
    minAdvanceHours: number;
    maxAdvanceDays: number;
    cancellationHours: number;
  };
  operatingHours: {
    start: string;
    end: string;
    days: string[];
  };
}

interface ReservationModalProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export function ReservationModal({
  room,
  isOpen,
  onClose,
  onSubmit,
}: ReservationModalProps) {
  const language = useLocale();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    date: "",
    timePeriod: "",
    notes: "",
    specialRequests: "",
    attendees: 1,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.timePeriod) newErrors.timePeriod = "Time period is required";
    if (formData.attendees < 1)
      newErrors.attendees = "At least 1 attendee required";
    if (formData.attendees > (room?.capacity || 1))
      newErrors.attendees = `Maximum ${room?.capacity} attendees allowed`;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !room) return;
    onSubmit({
      ...formData,
      roomId: room.id,
      totalPrice: room.price,
    });
  };

  const getMinDate = () => {
    const today = new Date();
    const minDate = new Date(
      today.getTime() +
        (room?.bookingRules?.minAdvanceHours || 2) * 60 * 60 * 1000
    );
    return minDate.toISOString().split("T")[0];
  };

  const getMaxDate = () => {
    const today = new Date();
    const maxDate = new Date(
      today.getTime() +
        (room?.bookingRules?.maxAdvanceDays || 30) * 24 * 60 * 60 * 1000
    );
    return maxDate.toISOString().split("T")[0];
  };

  const getAmenityIcon = (amenity: string) => {
    const amenityLower = amenity.toLowerCase();
    if (amenityLower.includes("wifi")) return <Wifi className="h-4 w-4" />;
    if (amenityLower.includes("coffee")) return <Coffee className="h-4 w-4" />;
    if (
      amenityLower.includes("screen") ||
      amenityLower.includes("tv") ||
      amenityLower.includes("projector")
    )
      return <Monitor className="h-4 w-4" />;
    return <div className="h-4 w-4 rounded-full bg-gray-400" />;
  };

  if (!room) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Form Section */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className={errors.firstName ? "border-red-500" : ""}
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className={errors.lastName ? "border-red-500" : ""}
                  />
                  {errors.lastName && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className={errors.phone ? "border-red-500" : ""}
                />
                {errors.phone && (
                  <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && (
                  <p className="text-sm text-red-500 mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <Label htmlFor="date">Reservation Date *</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  min={getMinDate()}
                  max={getMaxDate()}
                  required
                  className={errors.date ? "border-red-500" : ""}
                />
                {errors.date && (
                  <p className="text-sm text-red-500 mt-1">{errors.date}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Book at least 4 hours in advance
                </p>
              </div>

              <div>
                <Label>Time Period *</Label>
                <RadioGroup
                  value={formData.timePeriod}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, timePeriod: value }))
                  }
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="first_half" id="first_half" />
                    <Label htmlFor="first_half">First Half (9 AM - 2 PM)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="second_half" id="second_half" />
                    <Label htmlFor="second_half">
                      Second Half (2 PM - 9 PM)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="full_day" id="full_day" />
                    <Label htmlFor="full_day">Full day (9 AM - 9 PM)</Label>
                  </div>
                </RadioGroup>
                {errors.timePeriod && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.timePeriod}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="attendees">Number of Attendees *</Label>
                <Select
                  value={formData.attendees.toString()}
                  onValueChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      attendees: parseInt(value),
                    }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select number of attendees" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: room.capacity }, (_, i) => i + 1).map(
                      (num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} {num === 1 ? "person" : "people"}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
                {errors.attendees && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.attendees}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="notes">Special Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Any special requirements or notes..."
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="specialRequests">
                  Special Requests (Optional)
                </Label>
                <Textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleInputChange}
                  placeholder="Any special setup or catering requests..."
                  rows={2}
                />
              </div>
            </div>

            {/* Room Details Section */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Room Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Room:</span>
                    <span className="font-medium">
                      {language === "ar" ? room.name_ar : room.name_en}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <span className="font-medium">
                      {language === "ar" ? room.locationAr : room.location}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Size:</span>
                    <span className="font-medium">
                      {language === "ar" ? room.sizeAr : room.size}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Capacity:</span>
                    <span className="font-medium">{room.capacity} people</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-medium">
                      {room.duration?.replace("_", " ")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Operating Hours:</span>
                    <span className="font-medium">
                      {room.operatingHours?.start} - {room.operatingHours?.end}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total Price:</span>
                    <span>EGP {room?.price}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {room?.amenities?.map((amenity, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-sm"
                      >
                        {getAmenityIcon(amenity)}
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Booking Policy
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Min. Advance Booking:</span>
                    <span>{room?.bookingRules?.minAdvanceHours} hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Max. Advance Booking:</span>
                    <span>{room?.bookingRules?.maxAdvanceDays} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Free Cancellation:</span>
                    <span>
                      Up to {room?.bookingRules?.cancellationHours} hours before
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Confirm Reservation</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
