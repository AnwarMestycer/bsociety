"use client";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  ShoppingBag,
  Calendar,
  Coffee,
  Building,
  LogOut,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { name: "Reservations", href: "/admin/reservations", icon: Calendar },
  { name: "Products", href: "/admin/products", icon: Coffee },
  { name: "Rooms", href: "/admin/rooms", icon: Building },
];

export function AdminSidebar() {
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="w-64 bg-white shadow-lg border-r">
      <div className="p-6">
        <h2 className="text-xl font-bold text-primary">B'society Admin</h2>
      </div>
      <nav className="mt-6">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-primary transition-colors duration-200"
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="relative w-full flex items-center justify-center py-4">
        <Button
          onClick={handleLogout}
          variant="outline"
          className="mx-auto bg-transparent"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
