import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { ShoppingBag, Package, Clock, AlertCircle, MapPin, Truck } from "lucide-react";
import { BranchFilter } from "../components/branchFilters";

interface OrdersPageProps {
  searchParams: Promise<{
    branch_id?: string;
  }>;
}

export default async function OrdersPage({ searchParams }: OrdersPageProps) {
  const supabase = await createClient();
  const resolvedSearchParams = await searchParams; 
  const selectedBranchId = resolvedSearchParams.branch_id;

  try {
    // Fetch all branches for the filter
    const { data: branches, error: branchesError } = await supabase
      .from("branches")
      .select("id, name_en")
      .order("name_en");

    if (branchesError) {
      console.error("Error fetching branches:", branchesError);
    }

    // Build the orders query
    let ordersQuery = supabase
      .from("orders")
      .select(`
        *,
        branches (
          id,
          name_en,
          name_ar,
          address_en,
          address_ar,
          branch_phone
        )
      `);

    // Apply branch filter if selected
    if (selectedBranchId) {
      ordersQuery = ordersQuery.eq("branch_id", selectedBranchId);
    }

    // Execute the query
    const { data: orders, error } = await ordersQuery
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

    const getOrderTypeColor = (orderType: string) => {
      switch (orderType.toLowerCase()) {
        case "delivery":
          return "bg-blue-50 text-blue-700 border-blue-200";
        case "pickup":
          return "bg-purple-50 text-purple-700 border-purple-200";
        default:
          return "bg-gray-50 text-gray-700 border-gray-200";
      }
    };

    const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleString();
    };

    // Get selected branch name for display
    const selectedBranch = branches?.find(branch => branch.id === selectedBranchId);

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Orders Management</h1>
          <p className="text-gray-600">
            Manage customer orders and update their status
          </p>
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-gray-500">
              Total orders found: {orders?.length || 0}
              {selectedBranch && (
                <span className="ml-2 text-blue-600 font-medium">
                  (Filtered by: {selectedBranch.name_en})
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Branch Filter */}
        <div className="bg-white border rounded-lg p-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Filter by Branch</h3>
          <BranchFilter branches={branches || []} selectedBranchId={selectedBranchId} />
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
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-lg">
                          Order #{order.id.toString().slice(-8)}
                        </CardTitle>
                        <Badge className={getOrderTypeColor(order.order_type || "")}>
                          <div className="flex items-center gap-1">
                            {order.order_type === "delivery" ? (
                              <Truck className="h-3 w-3" />
                            ) : (
                              <Package className="h-3 w-3" />
                            )}
                            {order.order_type?.toUpperCase() || "UNKNOWN"}
                          </div>
                        </Badge>
                      </div>
                      
                      {/* Always show branch information */}
                      {order.branches && (
                        <div className={`border rounded-lg p-3 mt-2 ${
                          order.order_type === "delivery" 
                            ? "bg-blue-50 border-blue-200" 
                            : "bg-purple-50 border-purple-200"
                        }`}>
                          <p className={`text-sm font-medium mb-2 flex items-center gap-1 ${
                            order.order_type === "delivery" 
                              ? "text-blue-800" 
                              : "text-purple-800"
                          }`}>
                            <MapPin className="h-3 w-3" />
                            {order.order_type === "delivery" ? "Preparing Branch:" : "Pickup Branch:"}
                          </p>
                          <p className={`text-sm font-medium ${
                            order.order_type === "delivery" 
                              ? "text-blue-700" 
                              : "text-purple-700"
                          }`}>
                            {order.branches.name_en}
                          </p>
                          <p className={`text-xs ${
                            order.order_type === "delivery" 
                              ? "text-blue-600" 
                              : "text-purple-600"
                          }`}>
                            📞 {order.branches.branch_phone}
                          </p>
                          
                          {/* Show delivery address for delivery orders */}
                          {order.order_type === "delivery" && order.delivery_address && (
                            <div className="mt-2 pt-2 border-t border-blue-200">
                              <p className="text-xs font-medium text-blue-800 mb-1">Delivery Address:</p>
                              <p className="text-xs text-blue-700">
                                📍 {order.delivery_address}
                              </p>
                            </div>
                          )}
                          
                          {/* Customer information */}
                          <div className={`mt-2 pt-2 border-t ${
                            order.order_type === "delivery" 
                              ? "border-blue-200" 
                              : "border-purple-200"
                          }`}>
                            <p className={`text-xs font-medium mb-1 ${
                              order.order_type === "delivery" 
                                ? "text-blue-800" 
                                : "text-purple-800"
                            }`}>Customer Info:</p>
                            <p className={`text-xs ${
                              order.order_type === "delivery" 
                                ? "text-blue-700" 
                                : "text-purple-700"
                            }`}>
                              👤 {order.customer_name || "No name"}
                            </p>
                            <p className={`text-xs ${
                              order.order_type === "delivery" 
                                ? "text-blue-700" 
                                : "text-purple-700"
                            }`}>
                              📱 {order.customer_phone || "No phone"}
                            </p>
                            {order.customer_email && (
                              <p className={`text-xs ${
                                order.order_type === "delivery" 
                                  ? "text-blue-700" 
                                  : "text-purple-700"
                              }`}>
                                ✉️ {order.customer_email}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                      
                      {/* Show fallback branch info if branches relation is null but branch_name exists */}
                      {!order.branches && order.branch_name && (
                        <div className={`border rounded-lg p-3 mt-2 ${
                          order.order_type === "delivery" 
                            ? "bg-blue-50 border-blue-200" 
                            : "bg-purple-50 border-purple-200"
                        }`}>
                          <p className={`text-sm font-medium mb-2 flex items-center gap-1 ${
                            order.order_type === "delivery" 
                              ? "text-blue-800" 
                              : "text-purple-800"
                          }`}>
                            <MapPin className="h-3 w-3" />
                            {order.order_type === "delivery" ? "Preparing Branch:" : "Pickup Branch:"}
                          </p>
                          <p className={`text-sm font-medium ${
                            order.order_type === "delivery" 
                              ? "text-blue-700" 
                              : "text-purple-700"
                          }`}>
                            {order.branch_name}
                          </p>
                          {order.branch_address && (
                            <p className={`text-xs ${
                              order.order_type === "delivery" 
                                ? "text-blue-600" 
                                : "text-purple-600"
                            }`}>
                              {order.branch_address}
                            </p>
                          )}
                          {order.branch_phone && (
                            <p className={`text-xs ${
                              order.order_type === "delivery" 
                                ? "text-blue-600" 
                                : "text-purple-600"
                            }`}>
                              📞 {order.branch_phone}
                            </p>
                          )}
                          
                          {/* Show delivery address for delivery orders */}
                          {order.order_type === "delivery" && order.delivery_address && (
                            <div className="mt-2 pt-2 border-t border-blue-200">
                              <p className="text-xs font-medium text-blue-800 mb-1">Delivery Address:</p>
                              <p className="text-xs text-blue-700">
                                📍 {order.delivery_address}
                              </p>
                            </div>
                          )}
                          
                          {/* Customer information */}
                          <div className={`mt-2 pt-2 border-t ${
                            order.order_type === "delivery" 
                              ? "border-blue-200" 
                              : "border-purple-200"
                          }`}>
                            <p className={`text-xs font-medium mb-1 ${
                              order.order_type === "delivery" 
                                ? "text-blue-800" 
                                : "text-purple-800"
                            }`}>Customer Info:</p>
                            <p className={`text-xs ${
                              order.order_type === "delivery" 
                                ? "text-blue-700" 
                                : "text-purple-700"
                            }`}>
                              👤 {order.customer_name || "No name"}
                            </p>
                            <p className={`text-xs ${
                              order.order_type === "delivery" 
                                ? "text-blue-700" 
                                : "text-purple-700"
                            }`}>
                              📱 {order.customer_phone || "No phone"}
                            </p>
                            {order.customer_email && (
                              <p className={`text-xs ${
                                order.order_type === "delivery" 
                                  ? "text-blue-700" 
                                  : "text-purple-700"
                              }`}>
                                ✉️ {order.customer_email}
                              </p>
                            )}
                          </div>
                        </div>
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
                        {order.delivery_cost && order.delivery_cost > 0 && (
                          <div className="flex justify-between items-center text-sm border-t pt-2">
                            <span className="text-gray-600">Delivery Fee:</span>
                            <span className="font-medium">
                              EGP {order.delivery_cost}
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

                  {/* Customer Notes */}
                  {order.notes && (
                    <div className="space-y-2">
                      <h4 className="font-medium text-gray-700">Notes:</h4>
                      <p className="text-sm text-gray-600 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        {order.notes}
                      </p>
                    </div>
                  )}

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
                {selectedBranch 
                  ? `No orders found for ${selectedBranch.name_en}. Try selecting a different branch or clear the filter.`
                  : "Customer orders will appear here when they place them."
                }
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