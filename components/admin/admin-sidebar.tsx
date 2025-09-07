"use client";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Calendar,
  Coffee,
  Building,
  Users,
  LogOut,
} from "lucide-react";

interface UserRole {
  role: "ADMIN" | "MANAGER";
}

const adminNavigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { name: "Reservations", href: "/admin/reservations", icon: Calendar },
  { name: "Products", href: "/admin/products", icon: Coffee },
  { name: "Rooms", href: "/admin/rooms", icon: Building },
  { name: "User Management", href: "/admin/managers", icon: Users },
];

const managerNavigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { name: "Reservations", href: "/admin/reservations", icon: Calendar },
  { name: "Products", href: "/admin/products", icon: Coffee },
  { name: "Rooms", href: "/admin/rooms", icon: Building },
];

export function AdminSidebar() {
  const router = useRouter();
  const supabase = createClient();
  const [userRole, setUserRole] = useState<"ADMIN" | "MANAGER" | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!session) {
          router.push("/auth/login");
          return;
        }

        const { data: user } = await supabase
          .from("users")
          .select("role")
          .eq("auth_id", session.user.id)
          .single();

        if (!user) {
          // User not found in users table, redirect to login
          await supabase.auth.signOut();
          router.push("/auth/login");
          return;
        }

        setUserRole(user.role);
      } catch (error) {
        console.error("Error fetching user role:", error);
        await supabase.auth.signOut();
        router.push("/auth/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUserRole();
  }, [supabase, router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) {
    return (
      <div className="w-64 bg-white shadow-lg border-r">
        <div className="p-6">
          <div className="animate-pulse h-6 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!userRole) {
    return null;
  }

  // Show admin navigation for admins, manager navigation for managers
  const navigation = userRole === "ADMIN" ? adminNavigation : managerNavigation;

  return (
    <div className="w-64 bg-white shadow-lg border-r">
      <div className="p-6">
        <h2 className="text-xl font-bold text-primary">B&apos;society Admin</h2>
        <p className="text-sm text-gray-500 mt-1">
          {userRole === "ADMIN" ? "Administrator" : "Manager"}
        </p>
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
      <div className="absolute bottom-0 w-full flex items-center justify-center py-4">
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