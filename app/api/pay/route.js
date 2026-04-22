import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { invoiceId } = await request.json();

    if (!invoiceId) {
      return NextResponse.json(
        { error: "Invoice ID is required" },
        { status: 400 },
      );
    }

    // Initialize Supabase with the SECRET SERVICE KEY
    // This runs securely on the Node.js server, not the browser
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
    );

    // Call the RPC
    const { data, error } = await supabase.rpc("fulfill_qr_invoice", {
      p_invoice_id: invoiceId,
    });

    if (error) throw error;

    return NextResponse.json({
      success: true,
      message: "Payment processed securely.",
    });
  } catch (error) {
    console.error("Payment Error:", error);
    return NextResponse.json(
      { error: error.message || "Payment failed." },
      { status: 500 },
    );
  }
}
