import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { ShoppingBag, Package, Clock, AlertCircle } from "lucide-react";

export default async function OrdersPage() {
  const supabase = await createClient();

  try {
    // Now fetch the orders with related data
    const { data: orders, error } = await supabase
      .from("orders")
      .select(`*`)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching orders:", error);
      return (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Orders Management</h1>
            <p className="text-gray-600">
              Manage customer orders and update their status
            </p>
          </div>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to fetch orders: {error.message}
            </AlertDescription>
          </Alert>
        </div>
      );
    }

    const getStatusColor = (status: string) => {
      switch (status.toLowerCase()) {
        case "completed":
          return "bg-green-100 text-green-800 border-green-200";
        case "pending":
          return "bg-yellow-100 text-yellow-800 border-yellow-200";
        case "cancelled":
          return "bg-red-100 text-red-800 border-red-200";
        case "processing":
          return "bg-blue-100 text-blue-800 border-blue-200";
        default:
          return "bg-gray-100 text-gray-800 border-gray-200";
      }
    };

    const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleString();
    };

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Orders Management</h1>
          <p className="text-gray-600">
            Manage customer orders and update their status
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Total orders found: {orders?.length || 0}
          </p>
        </div>

        {orders && orders.length > 0 ? (
          <div className="grid gap-6">
            {orders.map((order) => (
              <Card
                key={order.id}
                className="border shadow-sm hover:shadow-md transition-shadow"
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">
                        Order #{order.id.toString().slice(-8)}
                      </CardTitle>
                      <p className="text-sm text-gray-600 font-medium">
                        {order.customer_name || "No name provided"}
                      </p>
                      <p className="text-sm text-gray-600">
                        📞 {order.customer_phone || "No phone provided"}
                      </p>
                      {order.delivery_address && (
                        <p className="text-sm text-gray-600">
                          📍 {order.delivery_address}
                        </p>
                      )}
                      <p className="text-xs text-gray-500">
                        🕒 {formatDate(order.created_at)}
                      </p>
                    </div>
                    <div className="text-right space-y-2">
                      <Badge className={getStatusColor(order.status)}>
                        {order.status.toUpperCase()}
                      </Badge>
                      <p className="text-lg font-bold text-green-600">
                        {order.total_amount
                          ? `EGP ${order.total_amount}`
                          : "No amount"}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Order Items */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-700">Order Items:</h4>
                    {order.items && order.items.length > 0 ? (
                      <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                        {order.items.map((item: any) => (
                          <div
                            key={item.id}
                            className="flex justify-between items-center text-sm"
                          >
                            <span className="flex-1">
                              {item.name || item.name_ar || "Unknown item"}
                              <span className="text-gray-500 ml-1">
                                ×{item.quantity}
                              </span>
                            </span>
                            <span className="font-medium">
                              EGP {item.price || "0"}
                            </span>
                          </div>
                        ))}
                        {order.delivery_fee && (
                          <div className="flex justify-between items-center text-sm border-t pt-2">
                            <span className="text-gray-600">Delivery Fee:</span>
                            <span className="font-medium">
                              EGP {order.delivery_fee}
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500 italic">
                        No items found for this order
                      </p>
                    )}
                  </div>

                  {/* Order Status Update */}
                  <div className="pt-2 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">
                        Update Status:
                      </span>
                      <OrderStatusSelect
                        orderId={order.id}
                        currentStatus={order.status}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-16 border-0 shadow-sm bg-gray-50">
            <CardContent>
              <ShoppingBag className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">
                No Orders Found
              </h3>
              <p className="text-gray-500 mb-6">
                Customer orders will appear here when they place them.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  <span>Orders will show customer details</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Track order status in real-time</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  } catch (error) {
    console.error("Unexpected error in OrdersPage:", error);
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Orders Management</h1>
          <p className="text-gray-600">
            Manage customer orders and update their status
          </p>
        </div>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            An unexpected error occurred:{" "}
            {error instanceof Error ? error.message : "Unknown error"}
          </AlertDescription>
        </Alert>
      </div>
    );
  }
}
