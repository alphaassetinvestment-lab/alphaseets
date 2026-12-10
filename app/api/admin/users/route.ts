import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { createClient as createServerSupabase } from "@/lib/supabase/server";

async function getAdminContext() {
  const serverSupabase = await createServerSupabase();
  const { data: { user } } = await serverSupabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized: Not signed in.", status: 401 as const, serverSupabase, adminClient: null };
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
    return { error: "Forbidden: Admin privileges required.", status: 403 as const, serverSupabase, adminClient: null };
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const adminClient =
    supabaseUrl && serviceKey && serviceKey.trim().length > 20
      ? createSupabaseClient(supabaseUrl, serviceKey, {
          auth: { autoRefreshToken: false, persistSession: false },
        })
      : null;

  return { error: null, status: 200 as const, serverSupabase, adminClient };
}

export async function GET() {
  try {
    const { error, status, serverSupabase, adminClient } = await getAdminContext();
    if (error) {
      return NextResponse.json({ success: false, error }, { status });
    }

    // 1. If we have a service-role adminClient, sync any auth.users missing from public.profiles
    if (adminClient) {
      const { data: authList, error: authErr } = await adminClient.auth.admin.listUsers({ perPage: 1000 });
      const { data: profiles, error: profErr } = await adminClient
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (!profErr && Array.isArray(profiles)) {
        // Backfill any auth.users not yet present in public.profiles
        if (!authErr && authList?.users?.length) {
          const existingIds = new Set(profiles.map((p: any) => p.id));
          const missing = authList.users.filter((u) => !existingIds.has(u.id));

          if (missing.length > 0) {
            const rowsToInsert = missing.map((u) => ({
              id: u.id,
              email: u.email || "",
              full_name: u.user_metadata?.full_name || (u.email ? u.email.split("@")[0] : "Investor"),
              username:
                u.user_metadata?.username ||
                `${(u.email || "user").split("@")[0]}_${u.id.slice(0, 4)}`,
              role:
                u.user_metadata?.role === "admin" || u.app_metadata?.role === "admin"
                  ? "admin"
                  : "user",
            }));

            const { data: inserted } = await adminClient
              .from("profiles")
              .upsert(rowsToInsert, { onConflict: "id" })
              .select("*");

            const merged = [...(inserted || rowsToInsert), ...profiles];
            return NextResponse.json({ success: true, data: merged });
          }
        }
        return NextResponse.json({ success: true, data: profiles });
      }
    }

    // 2. Fallback to authenticated admin session client
    const { data, error: queryErr } = await serverSupabase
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
    const { error, status, serverSupabase, adminClient } = await getAdminContext();
    if (error) {
      return NextResponse.json({ success: false, error }, { status });
    }

    const { userId, is_banned } = await req.json();
    if (!userId) {
      return NextResponse.json({ success: false, error: "userId is required." }, { status: 400 });
    }

    const client = adminClient || serverSupabase;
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
