import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingBag, Calendar, Coffee, Building } from "lucide-react"

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Get statistics
  const [ordersResult, reservationsResult, productsResult, roomsResult] = await Promise.all([
    supabase.from("orders").select("id", { count: "exact" }),
    supabase.from("reservations").select("id", { count: "exact" }),
    supabase.from("products").select("id", { count: "exact" }),
    supabase.from("rooms").select("id", { count: "exact" }),
  ])

  const stats = [
    {
      title: "Total Orders",
      value: ordersResult.count || 0,
      icon: ShoppingBag,
      description: "Orders placed today",
    },
    {
      title: "Reservations",
      value: reservationsResult.count || 0,
      icon: Calendar,
      description: "Active reservations",
    },
    {
      title: "Products",
      value: productsResult.count || 0,
      icon: Coffee,
      description: "Available products",
    },
    {
      title: "Rooms",
      value: roomsResult.count || 0,
      icon: Building,
      description: "Available rooms",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600">Welcome to B'society Admin Dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest orders from customers</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">No recent orders to display</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Reservations</CardTitle>
            <CardDescription>Latest room reservations</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">No recent reservations to display</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
