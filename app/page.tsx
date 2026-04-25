import React from "react";

export default function HomePage() {
  return (
    <div style={styles.pageBackground}>
      {/* 1. NAVIGATION BAR */}
      <nav style={styles.navbar}>
        <div style={styles.navContainer}>
          <img
            src="/fastpay-logo.png"
            alt="FastPay Logo"
            style={{ height: "28px", objectFit: "contain" }}
          />
          <div style={styles.betaBadge}>Early Access</div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <main style={styles.heroSection}>
        <div style={styles.heroContent}>
          <div style={styles.comingSoonTag}>🚀 Desktop App Coming Soon</div>
          <h1 style={styles.title}>
            Your Money, <br />
            <span style={styles.highlight}>Your Rules.</span>
          </h1>
          <p style={styles.subtitle}>
            The ultimate desktop-first digital wallet. Send money instantly,
            create virtual budget partitions, and generate secure QR payment
            slips with enterprise-grade atomic ledgers.
          </p>

          <div style={styles.ctaGroup}>
            <button style={styles.primaryBtn} disabled>
              Download for Windows (Beta)
            </button>
            <button style={styles.secondaryBtn}>Join the Waitlist</button>
          </div>
        </div>
      </main>

      {/* 3. CORE FEATURES GRID */}
      <section style={styles.featuresSection}>
        <h2 style={styles.sectionTitle}>Why choose FastPay?</h2>

        <div style={styles.grid}>
          {/* Feature 1 */}
          <div style={styles.card}>
            <div style={styles.iconCircle}>📁</div>
            <h3 style={styles.cardTitle}>Virtual Partitions</h3>
            <p style={styles.cardText}>
              Divide your balance into custom budget envelopes. Never
              accidentally spend your rent money on coffee again.
            </p>
          </div>

          {/* Feature 2 */}
          <div style={styles.card}>
            <div style={styles.iconCircle}>⚡</div>
            <h3 style={styles.cardTitle}>Atomic P2P Transfers</h3>
            <p style={styles.cardText}>
              Send money to friends instantly. Our double-entry ledger ensures
              your funds are mathematically protected against network drops.
            </p>
          </div>

          {/* Feature 3 */}
          <div style={styles.card}>
            <div style={styles.iconCircle}>📱</div>
            <h3 style={styles.cardTitle}>QR Payment Slips</h3>
            <p style={styles.cardText}>
              Generate timed invoices. Friends scan the code, and this secure
              web portal handles the rest.
            </p>
          </div>
        </div>
      </section>

      {/* 4. FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <img
            src="/fastpay-logo.png"
            alt="FastPay"
            style={{
              height: "20px",
              marginBottom: "15px",
              filter: "grayscale(100%) opacity(50%)",
            }}
          />
          <p style={styles.footerText}>
            © {new Date().getFullYear()} FastPay Financial Technologies. All
            rights reserved.
          </p>
          <p style={styles.footerText}>
            Powered by Next.js, Supabase & JavaFX.
          </p>
        </div>
      </footer>
    </div>
  );
}

// React Inline Styles mapped to your FastPay brand identity
const styles = {
  pageBackground: {
    backgroundColor: "#f4f7f9",
    minHeight: "100vh",
    fontFamily: "Segoe UI, -apple-system, sans-serif",
  },

  // Navigation
  navbar: {
    backgroundColor: "white",
    padding: "15px 0",
    borderBottom: "1px solid #e2e8f0",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  navContainer: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "0 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  betaBadge: {
    backgroundColor: "#e6f4ea",
    color: "#4caf50",
    padding: "5px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
  },

  // Hero
  heroSection: {
    padding: "100px 20px 80px 20px",
    display: "flex",
    justifyContent: "center",
    textAlign: "center",
  },
  heroContent: {
    maxWidth: "800px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  comingSoonTag: {
    backgroundColor: "#f1f5f9",
    color: "#4da6ff",
    padding: "8px 16px",
    borderRadius: "30px",
    fontSize: "14px",
    fontWeight: "bold",
    marginBottom: "20px",
    border: "1px solid #e2e8f0",
  },
  title: {
    fontSize: "clamp(40px, 6vw, 60px)",
    color: "#1a2130",
    lineHeight: 1.1,
    margin: "0 0 20px 0",
    fontWeight: "900",
  },
  highlight: { color: "#4da6ff" },
  subtitle: {
    fontSize: "18px",
    color: "#4a5568",
    lineHeight: 1.6,
    margin: "0 0 40px 0",
    maxWidth: "600px",
  },

  // CTA Buttons
  ctaGroup: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  primaryBtn: {
    backgroundColor: "#4da6ff",
    color: "white",
    padding: "15px 30px",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    cursor: "not-allowed",
    opacity: 0.8,
  },
  secondaryBtn: {
    backgroundColor: "white",
    color: "#1a2130",
    padding: "15px 30px",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "bold",
    border: "1px solid #cbd5e1",
    cursor: "pointer",
    boxShadow: "0 4px 6px rgba(0,0,0,0.02)",
  },

  // Features
  featuresSection: { backgroundColor: "white", padding: "80px 20px" },
  sectionTitle: {
    textAlign: "center",
    fontSize: "32px",
    color: "#1a2130",
    marginBottom: "50px",
    fontWeight: "bold",
  },
  grid: {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#f8fafc",
    padding: "40px 30px",
    borderRadius: "20px",
    flex: "1 1 300px",
    maxWidth: "350px",
    transition: "transform 0.2s ease",
    border: "1px solid #f1f5f9",
  },
  iconCircle: {
    backgroundColor: "white",
    width: "60px",
    height: "60px",
    borderRadius: "15px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
    marginBottom: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  },
  cardTitle: {
    fontSize: "20px",
    color: "#1a2130",
    marginBottom: "15px",
    fontWeight: "bold",
  },
  cardText: { fontSize: "15px", color: "#4a5568", lineHeight: 1.6 },

  // Footer
  footer: {
    backgroundColor: "#1a2130",
    padding: "60px 20px",
    textAlign: "center",
  },
  footerContent: {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  footerText: { color: "#a0aec0", fontSize: "14px", margin: "5px 0" },
} as const;
