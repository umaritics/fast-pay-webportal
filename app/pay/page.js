"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image"; // Next.js Optimized Image component
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

function PaymentContent() {
  const searchParams = useSearchParams();
  const invoiceId = searchParams.get("invoice");

  const [invoiceData, setInvoiceData] = useState(null);
  const [status, setStatus] = useState(invoiceId ? "LOADING" : "ERROR");
  const [errorMessage, setErrorMessage] = useState(
    invoiceId ? "" : "Invalid payment link.",
  );

  useEffect(() => {
    if (!invoiceId) return;

    async function fetchInvoice() {
      // Note: In a production environment, you should join this select
      // with the users table to fetch the creator's real name instead of 'FastPay Request'.
      const { data, error } = await supabase
        .from("qr_invoices")
        .select("amount, status, expires_at, creator_id")
        .eq("id", invoiceId)
        .single();

      if (error || !data) {
        setStatus("ERROR");
        setErrorMessage("Invoice not found.");
      } else if (data.status !== "PENDING") {
        setStatus("ERROR");
        setErrorMessage("Invoice has already been paid or expired.");
      } else if (new Date(data.expires_at) < new Date()) {
        setStatus("ERROR");
        setErrorMessage("This invoice has expired.");
      } else {
        setInvoiceData(data);
        setStatus("READY");
      }
    }

    fetchInvoice();
  }, [invoiceId]);

  const handlePayment = async () => {
    setStatus("PROCESSING");
    setErrorMessage("");

    try {
      const response = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId }),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus("SUCCESS");
      } else {
        setStatus("ERROR");
        setErrorMessage(result.error || "Payment failed.");
      }
    } catch (error) {
      setStatus("ERROR");
      setErrorMessage("Network error occurred.");
    }
  };

  // Format the date for Pakistani display (dd MMM yyyy)
  const formatExpiryDate = (isoString) => {
    return new Date(isoString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* 1. TOP BRANDING (Your Logo) */}
        <Image
          src="/fastpay-logo.png" // Put your transparent PNG in the 'public' folder
          alt="FastPay Logo"
          width={180}
          height={40}
          style={{ marginBottom: "25px", objectFit: "contain" }}
        />

        {status === "SUCCESS" ? (
          <div>
            <div style={styles.icon}>✅</div>
            <h3 style={{ color: "#4caf50" }}>Payment Successful</h3>
            <p style={styles.subtitle}>Funds have been transferred securely.</p>
          </div>
        ) : (
          <>
            {/* 2. Styled Recipient Details (Neutral colors, centered) */}
            <div style={styles.recipientGroup}>
              {/* Mock name until you join tables with users */}
              <div style={styles.recipientName}>Recipient Account</div>
              {/* Masking logic (replace with creator's general partition ID if you fetch it) */}
              <div style={styles.maskedAccount}>
                PK**********************
                {invoiceId?.substring(invoiceId.length - 4)}
              </div>
            </div>

            {/* 3. Styled Financials */}
            <div style={styles.financialsGroup}>
              <div style={styles.amount}>
                {status === "LOADING"
                  ? "Loading..."
                  : invoiceData
                    ? `PKR ${invoiceData.amount.toLocaleString()}`
                    : "---"}
              </div>

              {invoiceData && (
                <div style={styles.expiryLabel}>
                  Expires: {formatExpiryDate(invoiceData.expires_at)}
                </div>
              )}
            </div>

            {status === "ERROR" && (
              <div style={styles.error}>{errorMessage}</div>
            )}

            {/* 4. Pay Button remains the primary CTA */}
            <button
              style={{
                ...styles.btn,
                opacity: status === "READY" || status === "ERROR" ? 1 : 0.6,
              }}
              disabled={status !== "READY"}
              onClick={handlePayment}
            >
              {status === "PROCESSING" ? "Processing..." : "Pay Now"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function PayPage() {
  return (
    <Suspense fallback={<div style={styles.container}>Loading FastPay...</div>}>
      <PaymentContent />
    </Suspense>
  );
}

// Updated styles to match the Bank Card look and FastPay theme
const styles = {
  container: {
    fontFamily: "Segoe UI, sans-serif",
    backgroundColor: "#f4f7f9",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: 0,
  },
  card: {
    backgroundColor: "white",
    padding: "40px 30px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    textAlign: "center",
    width: "90%",
    maxWidth: "400px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  recipientGroup: { marginBottom: "20px" },
  recipientName: { color: "#1a2130", fontWeight: "bold", fontSize: "18px" },
  maskedAccount: { color: "#4a5568", fontSize: "13px" },
  financialsGroup: {
    width: "100%",
    backgroundColor: "#f8fafc",
    padding: "15px 0",
    borderRadius: "10px",
    marginBottom: "20px",
  },
  amount: {
    fontSize: "36px",
    fontWeight: "bold",
    color: "#1a2130",
    marginBottom: "5px",
  },
  expiryLabel: { color: "#ff6b6b", fontSize: "12px" },
  subtitle: { color: "#4a5568", marginTop: "10px" },
  btn: {
    backgroundColor: "#4da6ff",
    color: "white",
    border: "none",
    padding: "15px 30px",
    fontSize: "18px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontWeight: "bold",
    transition: "0.2s",
    marginTop: "10px",
  },
  error: { color: "#ff6b6b", marginBottom: "15px", fontSize: "14px" },
  icon: { fontSize: "50px", marginBottom: "10px" },
};
