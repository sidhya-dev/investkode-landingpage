import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — InvestKode AI",
  description:
    "Privacy Policy for InvestKode AI and InvestKode Private Limited, detailing our data protection practices and Google Calendar API user data compliance.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="legal-page-wrapper">
        <div className="legal-container">
          
          {/* Header Section */}
          <div className="legal-header">
            <div className="section-label">Legal &amp; Transparency</div>
            <h1 className="legal-title">Privacy Policy</h1>
            <div className="legal-meta">
              <span className="tag">Official Policy</span>
              <span>&bull;</span>
              <span>InvestKode Private Limited</span>
              <span>&bull;</span>
              <span>Effective: March 1, 2026</span>
              <span>&bull;</span>
              <span>Last Updated: March 1, 2026</span>
            </div>
          </div>

          {/* Quick Navigation Card */}
          <div className="legal-toc">
            <div className="legal-toc-title">Table of Contents</div>
            <div className="legal-toc-grid">
              <a href="#section-1" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">01</span>
                <span>Introduction</span>
              </a>
              <a href="#section-2" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">02</span>
                <span>Information We Collect</span>
              </a>
              <a href="#section-3" className="legal-toc-link" style={{ borderColor: "var(--accent2)", background: "rgba(249,115,22,0.06)" }}>
                <span className="text-[var(--accent2)] font-bold">03</span>
                <span className="font-semibold text-[var(--accent2)]">Google Calendar API</span>
              </a>
              <a href="#section-4" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">04</span>
                <span>Data Sharing &amp; Third Parties</span>
              </a>
              <a href="#section-5" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">05</span>
                <span>Revoking Access &amp; Deletion</span>
              </a>
              <a href="#section-6" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">06</span>
                <span>Security &amp; Encryption</span>
              </a>
              <a href="#section-7" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">07</span>
                <span>Contact Information</span>
              </a>
            </div>
          </div>

          {/* Document Content */}
          <div className="w-full">
            
            {/* Section 1 */}
            <section id="section-1" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">01</span>
                <span>Introduction &amp; Corporate Identity</span>
              </h2>
              <p className="legal-body">
                InvestKode AI (&ldquo;InvestKode&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is operated by <strong>InvestKode Private Limited</strong>. We provide an institutional-grade equity intelligence platform designed to empower investors with structured market insights, earnings call analytics, corporate transcript modeling, and real-time concall monitoring across Indian listed equities (NSE/BSE).
              </p>
              <p className="legal-body">
                We take your privacy and data security seriously. This Privacy Policy details our policies and practices regarding the collection, storage, processing, and protection of user data when you visit our website (
                <a href="https://investkode.ai" className="text-[var(--accent2)] underline">https://investkode.ai</a>
                ), use our web platform (
                <a href="https://app.investkode.ai" target="_blank" rel="noopener noreferrer" className="text-[var(--accent2)] underline">https://app.investkode.ai</a>
                ), or activate third-party features such as our <strong>Google Calendar Integration</strong>.
              </p>
            </section>

            {/* Section 2 */}
            <section id="section-2" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">02</span>
                <span>Information We Collect</span>
              </h2>
              
              <div className="legal-card">
                <h4>A. Account &amp; Identity Data</h4>
                <p className="legal-body" style={{ marginBottom: 0 }}>
                  When you create an account or authenticate via OAuth single sign-on, we collect your name, email address, profile identifier, and secure session tokens to maintain your verified user account.
                </p>
              </div>

              <div className="legal-card">
                <h4>B. Watchlists, Queries &amp; Preferences</h4>
                <p className="legal-body" style={{ marginBottom: 0 }}>
                  We store your tracked stock watchlists, search queries, company alert configurations, and transcript reading history to personalize your research feed and calculate portfolio intelligence metrics.
                </p>
              </div>

              <div className="legal-card">
                <h4>C. Technical Telemetry &amp; Logs</h4>
                <p className="legal-body" style={{ marginBottom: 0 }}>
                  Standard diagnostic data including browser type, operating system, IP address, and platform usage telemetry to monitor service stability, prevent malicious activity, and ensure infrastructure reliability.
                </p>
              </div>
            </section>

            {/* Section 3 - Google OAuth & Calendar Disclosure */}
            <section id="section-3" className="legal-section p-0">
              <div className="legal-google-box">
                <div className="tag" style={{ display: "inline-block", marginBottom: "1rem" }}>
                  Mandatory Google API Disclosure
                </div>
                
                <h2 className="legal-section-heading" style={{ marginTop: 0 }}>
                  <span className="legal-num">03</span>
                  <span>Google Calendar API Integration &amp; User Data Policy</span>
                </h2>

                <p className="legal-body" style={{ color: "var(--text)", fontWeight: 500 }}>
                  InvestKode AI includes an optional Google Calendar Integration that allows users to automatically synchronize scheduled corporate earnings concalls, results presentations, and investor meetings directly into their personal Google Calendar.
                </p>

                <div style={{ marginTop: "1.25rem" }}>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.4rem" }}>
                    A. Google OAuth Scope Requested
                  </h4>
                  <div className="legal-code-badge">
                    https://www.googleapis.com/auth/calendar.events
                  </div>
                  <p className="legal-body" style={{ fontSize: "0.88rem", marginTop: "0.4rem" }}>
                    This scope grants permission to view, create, edit, and delete calendar events on your primary Google Calendar.
                  </p>
                </div>

                <div style={{ marginTop: "1.5rem" }}>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.4rem" }}>
                    B. Why We Request This Scope &amp; How It Is Used
                  </h4>
                  <ul className="legal-list">
                    <li>
                      <strong style={{ color: "var(--text)" }}>Concall Schedule Sync:</strong> When you add companies to your Watchlist and enable Calendar Sync, InvestKode AI automatically creates calendar events with the confirmed earnings call date, time, dial-in numbers, and live webcast links.
                    </li>
                    <li>
                      <strong style={{ color: "var(--text)" }}>Automated Event Updates:</strong> When a company updates or reschedules its earnings call on stock exchange filings (BSE/NSE), InvestKode AI updates only that specific concall event so your calendar remains accurate.
                    </li>
                    <li>
                      <strong style={{ color: "var(--text)" }}>Event Removal on Untrack:</strong> If you remove a company from your watchlist or turn off calendar sync, InvestKode AI deletes only the events created by InvestKode AI.
                    </li>
                    <li>
                      <strong style={{ color: "var(--text)" }}>Zero Access to Personal Events:</strong> InvestKode AI <strong>never</strong> reads, modifies, indexes, or stores your private personal events, meetings, or other non-InvestKode calendar data.
                    </li>
                  </ul>
                </div>

                {/* Limited Use Box */}
                <div className="legal-limited-use">
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem" }}>
                    Google Limited Use Compliance Statement
                  </h4>
                  <p className="legal-body" style={{ fontSize: "0.88rem", marginBottom: "0.75rem" }}>
                    InvestKode AI&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{" "}
                    <a
                      href="https://developers.google.com/terms/api-services-user-data-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent2)] font-semibold underline"
                    >
                      Google API Services User Data Policy
                    </a>
                    , including the <strong>Limited Use</strong> requirements:
                  </p>
                  <ul className="legal-list" style={{ margin: 0 }}>
                    <li>Google user data is <strong>never sold</strong> to data brokers, advertisers, or third parties.</li>
                    <li>Google Calendar data is <strong>never used</strong> to serve advertisements or promotional campaigns.</li>
                    <li>Google Calendar data is <strong>never used</strong> to train artificial intelligence or machine learning models.</li>
                    <li>Human access to Google user data is strictly prohibited unless specifically authorized by you for technical support or required by law.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="section-4" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">04</span>
                <span>Data Sharing &amp; Third Parties</span>
              </h2>
              <p className="legal-body">
                We do not sell, rent, or monetize your personal data. We only share information with trusted infrastructure providers necessary to operate our service:
              </p>
              <ul className="legal-list">
                <li><strong>Cloud Infrastructure &amp; Databases:</strong> Encrypted hosting and databases (AWS, Azure, PostgreSQL, MongoDB) located in secure data centers.</li>
                <li><strong>Authentication Services:</strong> Secure OAuth single sign-on providers to authenticate user identity.</li>
                <li><strong>Legal &amp; Regulatory Authorities:</strong> Disclosures mandated under applicable Indian law, court order, or official regulatory process.</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section id="section-5" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">05</span>
                <span>Revoking Access &amp; Data Deletion</span>
              </h2>
              <p className="legal-body">
                You retain complete control over your accounts and connected services:
              </p>
              <div className="legal-card">
                <h4>A. Disconnecting Google OAuth Permissions</h4>
                <p className="legal-body">
                  You can disconnect Google Calendar sync at any time in InvestKode Settings, or immediately revoke permissions directly via your{" "}
                  <a
                    href="https://myaccount.google.com/permissions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent2)] font-semibold underline"
                  >
                    Google Account Security Permissions (https://myaccount.google.com/permissions)
                  </a>.
                </p>
              </div>
              <div className="legal-card">
                <h4>B. Complete Account &amp; Data Deletion</h4>
                <p className="legal-body" style={{ marginBottom: 0 }}>
                  To permanently delete your account, saved watchlists, and all stored credentials, email us at{" "}
                  <a
                    href="mailto:team@investkode.ai"
                    className="text-[var(--accent2)] font-semibold underline"
                  >
                    team@investkode.ai
                  </a>
                  . We will purge all associated personal records from our production servers within 30 days.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section id="section-6" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">06</span>
                <span>Security &amp; Encryption Standards</span>
              </h2>
              <p className="legal-body">
                All data in transit is encrypted using modern TLS 1.3 cryptographic protocols. Sensitive credentials, OAuth tokens, and API secrets are encrypted at rest using AES-256 standards. Our systems are guarded by strict role-based access control (RBAC) and automated threat monitoring.
              </p>
            </section>

            {/* Section 7 */}
            <section id="section-7" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">07</span>
                <span>Contact Us</span>
              </h2>
              <p className="legal-body">
                For questions, concerns, or requests regarding this Privacy Policy or our Google OAuth verification, please contact our Data Protection Officer:
              </p>
              <div className="legal-card" style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}>
                <p style={{ fontWeight: 800, fontSize: "1.05rem", color: "var(--text)", marginBottom: "0.25rem", fontFamily: "'Space Grotesk', sans-serif" }}>
                  InvestKode Private Limited
                </p>
                <p className="legal-body" style={{ marginBottom: "0.25rem" }}>Attn: Privacy &amp; Data Protection Officer</p>
                <p className="legal-body" style={{ marginBottom: "0.25rem" }}>
                  Email: <a href="mailto:team@investkode.ai" className="text-[var(--accent2)] underline font-medium">team@investkode.ai</a>
                </p>
                <p className="legal-body" style={{ marginBottom: 0 }}>
                  Website: <a href="https://investkode.ai" className="text-[var(--accent2)] underline font-medium">https://investkode.ai</a>
                </p>
              </div>
            </section>

          </div>

          {/* Bottom Actions */}
          <div className="legal-bottom-nav">
            <Link href="/" className="legal-nav-link back">
              <span>&larr;</span>
              <span>Back to Home</span>
            </Link>
            <Link href="/terms" className="legal-nav-link next">
              <span>Terms of Service</span>
              <span>&rarr;</span>
            </Link>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
