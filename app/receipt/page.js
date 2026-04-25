"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import html2canvas from "html2canvas";

function ReceiptContent() {
  const searchParams = useSearchParams();
  const txId = searchParams.get("id");
  const receiptRef = useRef(null);

  // 1. Initialize state intelligently. If txId is null, start immediately in ERROR state.
  const [status, setStatus] = useState(txId ? "LOADING" : "ERROR");
  const [errorMessage, setErrorMessage] = useState(
    txId ? "" : "Invalid receipt link.",
  );
  const [txData, setTxData] = useState(null);

  useEffect(() => {
    // 2. We only need the effect to run if we actually have an ID to fetch.
    // No synchronous state setting happens here anymore!
    if (!txId) return;

    async function fetchReceipt() {
      try {
        const res = await fetch(`/api/receipt?id=${txId}`);
        const data = await res.json();

        // Setting state AFTER an async await is perfectly fine and won't trigger the warning!
        if (res.ok) {
          setTxData(data);
          setStatus("READY");
        } else {
          setStatus("ERROR");
          setErrorMessage(data.error || "Receipt not found.");
        }
      } catch (err) {
        setStatus("ERROR");
        setErrorMessage("Network error occurred.");
      }
    }

    fetchReceipt();
  }, [txId]);

  // Snapshot & Download Logic
  const handleDownload = async () => {
    if (!receiptRef.current) return;

    try {
      // Take a screenshot of the specific div
      const canvas = await html2canvas(receiptRef.current, {
        scale: 2,
        useCORS: true,
      });
      const image = canvas.toDataURL("image/png");

      // Create a fake <a> tag to trigger the browser download
      const link = document.createElement("a");
      link.href = image;
      const shortId = txId.split("-")[0].toUpperCase();
      link.download = `FastPay_Receipt_${shortId}.png`;
      link.click();
    } catch (error) {
      console.error("Failed to download receipt:", error);
      alert("Failed to download receipt.");
    }
  };

  // Helper functions for formatting
  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const extractName = (description) => {
    // "Sent to Shahmeer Atif" -> "Shahmeer Atif"
    if (description?.startsWith("Sent to ")) return description.substring(8);
    if (description?.startsWith("Received from "))
      return description.substring(14);
    return "FastPay User";
  };

  if (status === "LOADING")
    return <div style={styles.centerContainer}>Loading secure receipt...</div>;
  if (status === "ERROR")
    return (
      <div style={styles.centerContainer}>
        <p style={styles.error}>{errorMessage}</p>
      </div>
    );

  const shortTxId = txId.split("-")[0].toUpperCase();
  const formattedAmount = `Rs. ${Number(txData.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
  const extractedName = extractName(txData.description);
  const dateStr = formatDate(txData.created_at);

  return (
    <div style={styles.pageBackground}>
      {/* THIS IS THE AREA THAT GETS SNAPSHOTTED */}
      <div ref={receiptRef} style={styles.receiptContainer}>
        {/* Header Icon */}
        <div style={styles.iconCircle}>
          <img
            src="/fastpay-logo.png"
            alt="FastPay"
            style={{
              width: "150px",
              height: "80px",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Header Info */}
        <h2 style={styles.nameLabel}>{extractedName}</h2>
        <p style={styles.subtext}>FastPay Transfer</p>

        <h1 style={styles.amountLabel}>{formattedAmount}</h1>
        <p style={styles.subtext}>{dateStr}</p>

        {/* CARD 1: Amount Breakdown */}
        <div style={styles.innerCard}>
          <div style={styles.row}>
            <span style={styles.label}>Transfer Amount</span>
            <span style={styles.value}>{formattedAmount}</span>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Fees & Taxes</span>
            <span style={styles.value}>Rs. 0.00</span>
          </div>
          <hr style={styles.divider} />
          <div style={styles.row}>
            <span style={styles.label}>Total Amount</span>
            <span style={{ ...styles.value, fontWeight: "bold" }}>
              {formattedAmount}
            </span>
          </div>
        </div>

        {/* CARD 2: Transaction Details */}
        <div style={styles.innerCard}>
          <div style={styles.row}>
            <span style={styles.label}>Transaction ID</span>
            <span style={styles.value}>{shortTxId}</span>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Transaction Time</span>
            <span style={styles.value}>{dateStr}</span>
          </div>
        </div>

        {/* Footer Branding */}
        <div style={styles.footerBranding}>
          <span style={styles.label}>Paid with</span>
          {/* Make sure fastpay-logo.png is in your Next.js 'public' folder */}
          <img
            src="/fastpay-logo.png"
            alt="FastPay"
            style={{
              height: "16px",
              width: "auto",
              marginLeft: "5px",
              marginBottom: "-2px",
              objectFit: "contain",
            }}
          />
        </div>
      </div>

      {/* ACTION BUTTON (Not included in the downloaded image) */}
      <div style={styles.actionArea}>
        <button style={styles.downloadBtn} onClick={handleDownload}>
          Download Receipt
        </button>
      </div>
    </div>
  );
}

// Suspense Boundary required by Next.js for useSearchParams
export default function ReceiptPage() {
  return (
    <Suspense
      fallback={
        <div style={{ textAlign: "center", marginTop: "50px" }}>Loading...</div>
      }
    >
      <ReceiptContent />
    </Suspense>
  );
}

// React Inline Styles mapping to your JavaFX styling
const styles = {
  pageBackground: {
    backgroundColor: "#f4f7f9",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px 20px",
    fontFamily: "Segoe UI, sans-serif",
  },
  centerContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    fontFamily: "sans-serif",
  },
  receiptContainer: {
    backgroundColor: "white",
    padding: "0px 10px 10px 10px",
    borderRadius: "20px 20px 0 0",
    width: "100%",
    maxWidth: "420px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
  },
  iconCircle: {
    color: "white",
    width: "150px",
    height: "80px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "28px",
    marginBottom: "5px",
  },
  nameLabel: { color: "#1a2130", margin: "0 0 5px 0", fontSize: "18px" },
  subtext: { color: "#a0aec0", margin: "0 0 15px 0", fontSize: "13px" },
  amountLabel: {
    color: "#1a2130",
    margin: "10px 0 5px 0",
    fontSize: "36px",
    fontWeight: "bold",
  },
  innerCard: {
    backgroundColor: "white",
    padding: "15px",
    borderRadius: "10px",
    width: "100%",
    marginTop: "15px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  label: { color: "#a0aec0", fontSize: "14px" },
  value: { color: "#1a2130", fontSize: "14px" },
  divider: { border: "none", borderTop: "1px solid #f1f5f9", margin: "10px 0" },
  footerBranding: { display: "flex", alignItems: "center", marginTop: "20px" },
  actionArea: {
    backgroundColor: "white",
    padding: "20px 30px 30px 30px",
    borderRadius: "0 0 20px 20px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  },
  downloadBtn: {
    backgroundColor: "#f1f5f9",
    color: "#1a2130",
    border: "none",
    padding: "15px",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "10px",
    width: "100%",
    cursor: "pointer",
    transition: "0.2s",
  },
  error: { color: "#ff6b6b" },
};
