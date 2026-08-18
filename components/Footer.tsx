import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="footer-momentum">
        <Link href="/" className="footer-wordmark" style={{ textDecoration: "none" }}>
          <span>Invest</span>
          <strong>Kode</strong>
          <em> AI</em>
        </Link>
        <div className="footer-accent-wrapper">
          <svg
            className="footer-accent-svg"
            viewBox="0 0 100 14"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="footerAccentGrad"
                x1="0"
                y1="0"
                x2="100"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#c2410c" />
                <stop offset="55%" stopColor="#f97316" />
                <stop offset="85%" stopColor="#fb923c" />
                <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 0,10 L 82,10 C 91,10 97,3 100,2"
              stroke="url(#footerAccentGrad)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <svg
            className="footer-accent-dot"
            viewBox="0 0 10 8"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 1,1 L 8,4 L 1,7"
              stroke="#f97316"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="footer-tagline">Equity Intelligence Platform</div>
      </div>

      <div className="footer-nav-links">
        <a
          href="https://app.investkode.ai"
          target="_blank"
          rel="noopener noreferrer"
        >
          Launch Platform
        </a>
        <Link href="/#roles">Open Roles</Link>
        <Link href="/privacy" style={{ fontWeight: 600, color: "var(--text)" }}>
          Privacy Policy
        </Link>
        <Link href="/terms" style={{ fontWeight: 600, color: "var(--text)" }}>
          Terms of Service
        </Link>
      </div>

      <p>&copy; 2026 InvestKode AI. Democratizing equity research for India.</p>
    </footer>
  );
}
