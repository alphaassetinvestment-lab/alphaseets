import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { createClient as createServerSupabase } from "@/lib/supabase/server";

function getServiceClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && serviceKey && serviceKey.trim().length > 20) {
    return createSupabaseClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return null;
}

async function getAuthInfo() {
  const serverSupabase = await createServerSupabase();
  const { data: { user } } = await serverSupabase.auth.getUser();
  if (!user) return { user: null, isAdmin: false, serverSupabase };

  let isAdmin = user.user_metadata?.role === "admin" || user.app_metadata?.role === "admin";
  if (!isAdmin) {
    const { data: profile } = await serverSupabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();
    if (profile?.role === "admin") isAdmin = true;
  }
  return { user, isAdmin, serverSupabase };
}

// POST: Create a new support ticket (guests & logged-in users)
export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();
    if (!email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: "Email, subject, and message are required." },
        { status: 400 }
      );
    }

    const { user, serverSupabase } = await getAuthInfo();
    const client = getServiceClient() || serverSupabase;

    const { data, error } = await client
      .from("support_tickets")
      .insert([
        {
          user_id: user?.id || null,
          name: (name || user?.user_metadata?.full_name || email.split("@")[0]).trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          status: "open",
        },
      ])
      .select("*")
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// GET: Admins get all tickets; logged-in users get their own tickets
export async function GET(req: Request) {
  try {
    const { user, isAdmin, serverSupabase } = await getAuthInfo();
    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const scope = searchParams.get("scope");
    const client = (isAdmin && getServiceClient()) || serverSupabase;

    let query = client
      .from("support_tickets")
      .select("*")
      .order("created_at", { ascending: false });

    if (!isAdmin || scope === "mine") {
      query = query.eq("user_id", user.id);
    }

    const { data, error } = await query;
    if (error) throw error;

    return NextResponse.json({ success: true, data: data || [] });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PATCH: Admin reply & status update
export async function PATCH(req: Request) {
  try {
    const { user, isAdmin, serverSupabase } = await getAuthInfo();
    if (!user || !isAdmin) {
      return NextResponse.json({ success: false, error: "Admin privileges required." }, { status: 403 });
    }

    const { id, status, admin_reply } = await req.json();
    if (!id) {
      return NextResponse.json({ success: false, error: "Ticket ID is required." }, { status: 400 });
    }

    const client = getServiceClient() || serverSupabase;

    const updates: any = { updated_at: new Date().toISOString() };
    if (status) updates.status = status;
    if (typeof admin_reply === "string") {
      updates.admin_reply = admin_reply.trim();
      updates.replied_at = new Date().toISOString();
      if (!status) updates.status = "replied";
    }

    const { data: ticket, error } = await client
      .from("support_tickets")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error) throw error;

    // Notify the user inside their dashboard if they have an account
    if (ticket?.user_id && typeof admin_reply === "string" && admin_reply.trim()) {
      await client.from("notifications").insert([
        {
          user_id: ticket.user_id,
          title: `Support Reply: ${ticket.subject}`,
          message: admin_reply.trim().slice(0, 220),
          type: "info",
          link: "/dashboard/support",
          is_read: false,
        },
      ]);
    }

    return NextResponse.json({ success: true, data: ticket });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
