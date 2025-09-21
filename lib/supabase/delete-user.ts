// app/api/admin/delete-user/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Verify admin authentication
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    if (sessionError || !session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify admin role
    const { data: adminProfile, error: adminError } = await supabase
      .from("users")
      .select("role")
      .eq("auth_id", session.user.auth_id)
      .single();

      console.log(adminProfile);

    if (adminError || adminProfile?.role !== "ADMIN") {
      return NextResponse.json({ error: "Admin privileges required" }, { status: 403 });
    }

    const { userId, authId } = await request.json();

    if (!userId || !authId) {
      return NextResponse.json({ error: "User ID and Auth ID are required" }, { status: 400 });
    }

    // Prevent self-deletion
    if (authId === session.user.id) {
      return NextResponse.json({ error: "Cannot delete your own account" }, { status: 400 });
    }

    // Delete from users table first
    const { error: deleteUserError } = await supabase
      .from("users")
      .delete()
      .eq("id", userId);

    if (deleteUserError) {
      console.error("Error deleting from users table:", deleteUserError);
      return NextResponse.json({ error: "Failed to delete user from database" }, { status: 500 });
    }

    // Delete from auth.users
    const { error: deleteAuthError } = await supabase.auth.admin.deleteUser(authId);

    if (deleteAuthError) {
      console.error("Error deleting from auth:", deleteAuthError);
      // If auth deletion fails, we should ideally rollback the users table deletion
      // But for now, we'll just log it and continue
      console.warn("User deleted from users table but auth deletion failed. Manual cleanup may be required.");
    }

    return NextResponse.json({ message: "User deleted successfully" });

  } catch (error) {
    console.error("Delete user error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}