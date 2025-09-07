import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ShoppingBag,
  Calendar,
  Coffee,
  Building,
  TrendingUp,
  Users,
  Clock,
  Package,
} from "lucide-react";

export default async function AdminDashboard() {
  const supabase = await createClient();

  // Get statistics
  const [ordersResult, reservationsResult, productsResult, roomsResult] =
    await Promise.all([
      supabase.from("orders").select("id", { count: "exact" }),
      supabase.from("reservations").select("id", { count: "exact" }),
      supabase.from("products").select("id", { count: "exact" }),
      supabase.from("rooms").select("id", { count: "exact" }),
    ]);

  // Get recent orders
  const { data: recentOrders } = await supabase
    .from("orders")
    .select(`*`)
    .order("created_at", { ascending: false })
    .limit(5);

  // Get recent reservations
  const { data: recentReservations } = await supabase
    .from("reservations")
    .select(
      `
      id,
      first_name,
      last_name,
      phone,
      reservation_date,
      status,
      total_price,
      rooms (
        name_en
      )
    `
    )
    .order("created_at", { ascending: false })
    .limit(5);

  const stats = [
    {
      title: "Total Orders",
      value: ordersResult.count || 0,
      icon: ShoppingBag,
      description: "All time orders",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Reservations",
      value: reservationsResult.count || 0,
      icon: Calendar,
      description: "Active reservations",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Products",
      value: productsResult.count || 0,
      icon: Coffee,
      description: "Available products",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Rooms",
      value: roomsResult.count || 0,
      icon: Building,
      description: "Available rooms",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome to B'society Admin Dashboard
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {stat.value}
              </div>
              <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              Recent Orders
            </CardTitle>
            <CardDescription>Latest orders from customers</CardDescription>
          </CardHeader>
          <CardContent>
            {recentOrders && recentOrders.length > 0 ? (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">
                          #{order.id.slice(0, 8)}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {order.customer_name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.order_items?.length || 0} items • EGP{" "}
                        {order.total_amount}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        EGP {order.total_amount}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Package className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <h3 className="text-sm font-medium text-gray-600 mb-1">
                  No orders yet
                </h3>
                <p className="text-xs text-gray-500">
                  Orders will appear here when customers place them.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Reservations */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Recent Reservations
            </CardTitle>
            <CardDescription>Latest room reservations</CardDescription>
          </CardHeader>
          <CardContent>
            {recentReservations && recentReservations.length > 0 ? (
              <div className="space-y-4">
                {recentReservations.map((reservation) => (
                  <div
                    key={reservation.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">
                          #{reservation.id.slice(0, 8)}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}
                        >
                          {reservation.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {reservation.first_name} {reservation.last_name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {(reservation.rooms as any)?.name_en} •{" "}
                        {new Date(
                          reservation.reservation_date
                        ).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        EGP {reservation.total_price}
                      </p>
                      <p className="text-xs text-gray-500">
                        {reservation.phone}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <h3 className="text-sm font-medium text-gray-600 mb-1">
                  No reservations yet
                </h3>
                <p className="text-xs text-gray-500">
                  Room reservations will appear here when customers book them.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
