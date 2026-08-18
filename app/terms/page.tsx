import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — InvestKode AI",
  description:
    "Terms of Service governing the use of the InvestKode AI equity intelligence platform operated by InvestKode Private Limited.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="legal-page-wrapper">
        <div className="legal-container">
          
          {/* Header Section */}
          <div className="legal-header">
            <div className="section-label">Legal Agreement</div>
            <h1 className="legal-title">Terms of Service</h1>
            <div className="legal-meta">
              <span className="tag">User Agreement</span>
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
                <span>Acceptance of Terms</span>
              </a>
              <a href="#section-2" className="legal-toc-link" style={{ borderColor: "var(--accent2)", background: "rgba(249,115,22,0.06)" }}>
                <span className="text-[var(--accent2)] font-bold">02</span>
                <span className="font-semibold text-[var(--accent2)]">SEBI &amp; Regulatory Disclaimer</span>
              </a>
              <a href="#section-3" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">03</span>
                <span>Platform Services</span>
              </a>
              <a href="#section-4" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">04</span>
                <span>Google Integrations</span>
              </a>
              <a href="#section-5" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">05</span>
                <span>User Accounts</span>
              </a>
              <a href="#section-6" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">06</span>
                <span>Acceptable Use</span>
              </a>
              <a href="#section-7" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">07</span>
                <span>Limitation of Liability</span>
              </a>
              <a href="#section-8" className="legal-toc-link">
                <span className="text-[var(--accent2)] font-bold">08</span>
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
                <span>Acceptance of Terms</span>
              </h2>
              <p className="legal-body">
                These Terms of Service (&ldquo;Terms&rdquo;) constitute a legally binding agreement between you (&ldquo;User&rdquo;, &ldquo;you&rdquo;, or &ldquo;your&rdquo;) and <strong>InvestKode Private Limited</strong> (&ldquo;InvestKode AI&rdquo;, &ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), governing your access to and use of the InvestKode AI website (
                <a href="https://investkode.ai" className="text-[var(--accent2)] underline font-medium">https://investkode.ai</a>
                ), web application (
                <a href="https://app.investkode.ai" target="_blank" rel="noopener noreferrer" className="text-[var(--accent2)] underline font-medium">https://app.investkode.ai</a>
                ), API services, and associated analytical tools.
              </p>
              <p className="legal-body">
                By registering for, accessing, or using our platform, you acknowledge that you have read, understood, and agree to be bound by these Terms and our <Link href="/privacy" className="text-[var(--accent2)] underline font-medium">Privacy Policy</Link>.
              </p>
            </section>

            {/* Section 2 - Regulatory / SEBI Disclaimer */}
            <section id="section-2" className="legal-section p-0">
              <div className="legal-google-box" style={{ borderColor: "rgba(249,115,22,0.4)" }}>
                <div className="tag" style={{ display: "inline-block", marginBottom: "1rem" }}>
                  Important Regulatory Notice
                </div>
                <h2 className="legal-section-heading" style={{ marginTop: 0 }}>
                  <span className="legal-num">02</span>
                  <span>Research Intelligence &amp; SEBI Disclaimer</span>
                </h2>
                <p className="legal-body" style={{ color: "var(--text)", fontWeight: 700, fontSize: "1rem" }}>
                  InvestKode AI is a technological equity research analytics and market intelligence platform &mdash; not a SEBI registered investment adviser, research analyst, broker, or portfolio manager.
                </p>
                <ul className="legal-list">
                  <li>
                    <strong>Educational &amp; Research Purposes Only:</strong> All valuation models, automated DCF calculations, NLP earnings call summaries, concall transcripts, and financial ratios are provided exclusively for informational, educational, and analytical research purposes.
                  </li>
                  <li>
                    <strong>No Personalized Recommendations:</strong> InvestKode AI does not provide stock recommendations, price targets, buy/sell ratings, or personalized wealth advisory.
                  </li>
                  <li>
                    <strong>Inherent Market Risk:</strong> Securities investments in Indian financial markets (NSE/BSE) are subject to market risks. You are solely responsible for conducting independent due diligence and consulting with a qualified, SEBI-registered financial advisor before executing investment decisions.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section id="section-3" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">03</span>
                <span>Platform Services &amp; Features</span>
              </h2>
              <p className="legal-body">
                InvestKode AI provides institutional-grade analytical tools for retail and professional investors, including:
              </p>
              <ul className="legal-list">
                <li>Automated Natural Language Processing (NLP) of concall transcripts, investor presentations, and annual reports.</li>
                <li>Financial metrics, discounted cash flow (DCF) modeling frameworks, and historical corporate data aggregation.</li>
                <li>Custom company watchlists, earnings announcement trackers, and real-time concall alert feeds.</li>
                <li>Optional third-party calendar integrations for tracking scheduled earnings calls.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section id="section-4" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">04</span>
                <span>Third-Party Integrations &amp; Google Services</span>
              </h2>
              <div className="legal-card">
                <p className="legal-body">
                  When connecting third-party services like <strong>Google Calendar</strong>:
                </p>
                <ul className="legal-list">
                  <li>You grant InvestKode AI authorization to view, create, edit, and delete earnings concall events on your calendar for companies you actively track in accordance with our <Link href="/privacy" className="text-[var(--accent2)] underline font-medium">Privacy Policy</Link>.</li>
                  <li>InvestKode AI adheres strictly to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className="text-[var(--accent2)] font-semibold underline">Google API Services User Data Policy</a>, including the Limited Use requirements.</li>
                  <li>You can revoke integration permissions at any time via your account settings or directly at <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="text-[var(--accent2)] font-semibold underline">Google Account Security Permissions</a>.</li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section id="section-5" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">05</span>
                <span>User Accounts &amp; Security</span>
              </h2>
              <ul className="legal-list">
                <li>You must provide accurate and complete registration credentials and keep your account details current.</li>
                <li>You are solely responsible for maintaining the confidentiality of your credentials and all activity under your account.</li>
                <li>You must notify us immediately at <a href="mailto:team@investkode.ai" className="text-[var(--accent2)] underline">team@investkode.ai</a> upon discovering any unauthorized use or security breach.</li>
              </ul>
            </section>

            {/* Section 6 */}
            <section id="section-6" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">06</span>
                <span>Acceptable Use &amp; Prohibitions</span>
              </h2>
              <p className="legal-body">
                You agree not to:
              </p>
              <ul className="legal-list">
                <li>Use automated scripts, bots, or scrapers to extract bulk proprietary data or analytics without explicit written authorization.</li>
                <li>Reverse-engineer, decompile, or copy the algorithmic models or workflows powering InvestKode AI.</li>
                <li>Engage in illegal market manipulation, insider trading, or fraudulent practices under SEBI regulations.</li>
                <li>Attempt to bypass access controls, overload platform servers, or disrupt infrastructure security.</li>
              </ul>
            </section>

            {/* Section 7 */}
            <section id="section-7" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">07</span>
                <span>Limitation of Liability</span>
              </h2>
              <p className="legal-body">
                To the maximum extent permitted by applicable law, InvestKode Private Limited, its founders, officers, and employees shall not be liable for any direct, indirect, consequential, special, or punitive damages, or for any investment losses, lost profits, or business interruptions resulting from your reliance on or use of the platform.
              </p>
            </section>

            {/* Section 8 */}
            <section id="section-8" className="legal-section p-0">
              <h2 className="legal-section-heading">
                <span className="legal-num">08</span>
                <span>Governing Law &amp; Contact</span>
              </h2>
              <div className="legal-card" style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}>
                <p style={{ fontWeight: 800, fontSize: "1.05rem", color: "var(--text)", marginBottom: "0.25rem", fontFamily: "'Space Grotesk', sans-serif" }}>
                  InvestKode Private Limited
                </p>
                <p className="legal-body" style={{ marginBottom: "0.25rem" }}>Governing Jurisdiction: Laws of India</p>
                <p className="legal-body" style={{ marginBottom: "0.25rem" }}>
                  Contact Email:{" "}
                  <a href="mailto:team@investkode.ai" className="text-[var(--accent2)] underline font-medium">
                    team@investkode.ai
                  </a>
                </p>
                <p className="legal-body" style={{ marginBottom: 0 }}>
                  Official Website:{" "}
                  <a href="https://investkode.ai" className="text-[var(--accent2)] underline font-medium">
                    https://investkode.ai
                  </a>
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
            <Link href="/privacy" className="legal-nav-link next">
              <span>Privacy Policy</span>
              <span>&rarr;</span>
            </Link>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
