import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin"; // service role key
import { createClient } from "@/lib/supabase/server"; // normal supabase client

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { email, password, firstName, lastName, role } = await req.json();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: profile } = await supabase
    .from("users")
    .select("role")
    .eq("auth_id", session.user.id)
    .single();

  if (!profile || profile.role !== "ADMIN")
    return NextResponse.json({ error: "User not allowed" }, { status: 403 });

  // this call **must succeed** if supabaseAdmin is properly initialized
  const { data: newUser, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { first_name: firstName, last_name: lastName, role },
  });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  return NextResponse.json({ message: "User created", user: newUser });
}
