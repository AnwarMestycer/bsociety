"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCartStore } from "@/lib/store/cart-store";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  MapPin,
  Phone,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { CustomerInfoForm } from "@/components/cart/customer-info";
import { useLocale } from "next-intl";

export default function CartPage() {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [isLoadingBranches, setIsLoadingBranches] = useState(true);

  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    getTotalPrice,
    orderType,
    selectedBranch,
    branches,
    setOrderType,
    setSelectedBranch,
    setBranches,
  } = useCartStore();
  const language = useLocale() // This will be dynamic with i18n later

  const deliveryCost = 15;
  const totalPrice = getTotalPrice();
  const finalTotal =
    totalPrice +
    (totalPrice > 0 && orderType === "delivery" ? deliveryCost : 0);

  // Fetch branches on component mount
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("branches")
          .select("*")
          .order("name_en");

        if (error) {
          console.error("Error fetching branches:", error);
        } else {
          setBranches(data || []);
        }
      } catch (error) {
        console.error("Error fetching branches:", error);
      } finally {
        setIsLoadingBranches(false);
      }
    };

    fetchBranches();
  }, [setBranches]);

  const handleConfirmOrder = async (customerInfo: {
    name: string;
    phone: string;
    email: string;
    address: string;
    notes: string;
  }) => {
    if (items.length === 0) return;

    setIsSubmitting(true);

    try {
      const supabase = createClient();

      // Create order object with customer info
      const orderData = {
        items: items.map((item) => ({
          id: item.id,
          name: item.name,
          nameAr: item.nameAr,
          price: item.price,
          quantity: item.quantity,
          category: item.category,
          image: item.image,
        })),
        total_amount: finalTotal,
        order_type: orderType,
        branch_id: selectedBranch?.id || null,
        delivery_cost: orderType === "delivery" ? deliveryCost : 0,
        customer_name: customerInfo.name,
        customer_phone: customerInfo.phone,
        customer_email: customerInfo.email || null,
        delivery_address:
          orderType === "delivery" ? customerInfo.address : null,
        notes: customerInfo.notes || null,
        status: "pending",
        created_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from("orders")
        .insert([orderData])
        .select();

      if (error) {
        console.error("[v0] Supabase error:", error);
        alert(`Failed to place order: ${error.message}`);
        return;
      }

      // Clear cart and show success
      clearCart();
      setOrderSubmitted(true);
      setShowCustomerForm(false);
      setShowConfirmDialog(false);
    } catch (error) {
      console.error("[v0] Error placing order:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderSubmitted) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <CheckCircle className="h-16 w-16 mx-auto text-green-500 mb-4" />
          <h1 className="text-2xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-6">
            Your order has been placed successfully.
            {orderType === "delivery"
              ? " We'll deliver it in 30-45 minutes."
              : " It will be ready for pickup in 15-20 minutes."}
          </p>
          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link href="/menu">Order Again</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">
            Add some delicious items from our menu to get started
          </p>
          <Button asChild>
            <Link href="/menu">Browse Menu</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="relative h-20 w-20 flex-shrink-0">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={language === "ar" ? item.nameAr : item.name}
                        fill
                        className="object-cover rounded-md"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg">
                        {language === "ar" ? item.nameAr : item.name}
                      </h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {item.category}
                      </p>
                      <p className="text-lg font-bold text-primary mt-1">
                        {item.price} EGP
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="h-8 w-8 p-0"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="h-8 w-8 p-0"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>

                      <p className="text-sm font-medium">
                        {item.price * item.quantity} EGP
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="flex justify-between items-center pt-4">
              <Button variant="outline" onClick={clearCart}>
                Clear Cart
              </Button>
              <Button asChild variant="ghost">
                <Link href="/menu">Continue Shopping</Link>
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Type</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={orderType} onValueChange={setOrderType}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="delivery" id="delivery" />
                    <Label htmlFor="delivery">Delivery</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pickup" id="pickup" />
                    <Label htmlFor="pickup">Pickup from Branch</Label>
                  </div>
                </RadioGroup>

                {/* Branch Selection - Show for both delivery and pickup */}
                <div className="mt-4 space-y-3">
                  <Label className="text-sm font-medium">
                    Select Branch:
                  </Label>
                  
                  {isLoadingBranches ? (
                    <div className="flex items-center justify-center p-4">
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      <span className="text-sm text-muted-foreground">Loading branches...</span>
                    </div>
                  ) : branches.length > 0 ? (
                    <RadioGroup
                      value={selectedBranch?.id || ""}
                      onValueChange={(value) => {
                        const branch = branches.find((b) => b.id === value);
                        setSelectedBranch(branch || null);
                      }}
                    >
                      {branches.map((branch) => (
                        <div key={branch.id} className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value={branch.id} id={branch.id} />
                            <Label htmlFor={branch.id} className="font-medium">
                              {language === "ar" ? branch.name_ar : branch.name_en}
                            </Label>
                          </div>
                          <div className="ml-6 text-sm text-muted-foreground space-y-1">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span>
                                {language === "ar"
                                  ? branch.address_ar
                                  : branch.address_en}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              <span>{branch.branch_phone}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </RadioGroup>
                  ) : (
                    <p className="text-sm text-muted-foreground">No branches available</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{totalPrice} EGP</span>
                </div>

                {orderType === "delivery" && (
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span>{deliveryCost} EGP</span>
                  </div>
                )}

                <Separator />

                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{finalTotal} EGP</span>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  disabled={!selectedBranch || isLoadingBranches}
                  onClick={() => setShowCustomerForm(true)}
                >
                  Confirm Order
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  {orderType === "delivery"
                    ? "Delivery time: 30-45 minutes"
                    : "Ready for pickup in: 15-20 minutes"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Customer Info Form Dialog */}
      <Dialog open={showCustomerForm} onOpenChange={setShowCustomerForm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Your Order</DialogTitle>
            <DialogDescription>
              Please provide your contact information to place the order.
            </DialogDescription>
          </DialogHeader>

          <CustomerInfoForm
            orderType={orderType}
            onSubmit={handleConfirmOrder}
            onCancel={() => setShowCustomerForm(false)}
            isSubmitting={isSubmitting}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}