import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { createClient as createServerSupabase } from "@/lib/supabase/server";

async function getAdminPlansClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && serviceKey && serviceKey.trim().length > 20) {
    return createSupabaseClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }

  // Fallback to authenticated server client (preserves logged-in admin cookies for RLS)
  return await createServerSupabase();
}

// GET all investment plans
export async function GET() {
  try {
    const supabase = await getAdminPlansClient();
    const { data, error } = await supabase
      .from("investment_plans")
      .select("*")
      .order("min_amount", { ascending: true });

    if (error) throw error;
    return NextResponse.json({ success: true, data: data || [] });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST create or update investment plan
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id, ...planData } = body;
    const supabase = await getAdminPlansClient();

    if (id) {
      const { data, error } = await supabase
        .from("investment_plans")
        .update(planData)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return NextResponse.json({ success: true, data, message: "Plan updated successfully." });
    } else {
      const { data, error } = await supabase
        .from("investment_plans")
        .insert([planData])
        .select()
        .single();

      if (error) throw error;
      return NextResponse.json({ success: true, data, message: "Plan created successfully." });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE investment plan
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Plan ID is required." }, { status: 400 });
    }

    const supabase = await getAdminPlansClient();

    const { count } = await supabase
      .from("user_investments")
      .select("id", { count: "exact", head: true })
      .eq("plan_id", id);

    if (count && count > 0) {
      await supabase
        .from("investment_plans")
        .update({ is_active: false })
        .eq("id", id);

      return NextResponse.json({
        success: true,
        disabledInstead: true,
        message: `Plan has ${count} existing investor deposit(s). It has been disabled so new investors cannot join, while preserving historical payout records.`,
      });
    }

    const { error: delErr } = await supabase
      .from("investment_plans")
      .delete()
      .eq("id", id);

    if (delErr) throw delErr;

    return NextResponse.json({ success: true, message: "Plan deleted successfully." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
