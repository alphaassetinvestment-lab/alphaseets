import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { createClient as createServerSupabase } from "@/lib/supabase/server";

async function getPrivilegedAdminClient() {
  const serverSupabase = await createServerSupabase();
  const { data: { user } } = await serverSupabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized: Not signed in.", status: 401 as const, client: null };
  }

  const metaRole = user.user_metadata?.role || user.app_metadata?.role;
  let isAdmin = metaRole === "admin";

  if (!isAdmin) {
    const { data: profile } = await serverSupabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();
    if (profile?.role === "admin") isAdmin = true;
  }

  if (!isAdmin) {
    return { error: "Forbidden: Admin privileges required.", status: 403 as const, client: null };
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && serviceKey && serviceKey.trim().length > 20) {
    const adminClient = createSupabaseClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    return { error: null, status: 200 as const, client: adminClient };
  }

  // Fallback to authenticated admin session client (respects RLS with admin JWT)
  return { error: null, status: 200 as const, client: serverSupabase };
}

export async function GET() {
  try {
    const { error, status, client } = await getPrivilegedAdminClient();
    if (error || !client) {
      return NextResponse.json({ success: false, error }, { status });
    }

    const { data, error: queryErr } = await client
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });

    if (queryErr) throw queryErr;
    return NextResponse.json({ success: true, data: data || [] });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { error, status, client } = await getPrivilegedAdminClient();
    if (error || !client) {
      return NextResponse.json({ success: false, error }, { status });
    }

    const { userId, is_banned } = await req.json();
    if (!userId) {
      return NextResponse.json({ success: false, error: "userId is required." }, { status: 400 });
    }

    const { error: updateErr } = await client
      .from("profiles")
      .update({ is_banned: Boolean(is_banned), status: is_banned ? "banned" : "active" })
      .eq("id", userId);

    if (updateErr) throw updateErr;
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
