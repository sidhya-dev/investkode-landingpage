"use client";

import React from "react";

export default function Navbar() {
  return (
    <nav>
      <a className="nav-logo" href="#">
        <div className="wordmark">
          <span>Invest</span>
          <strong>Kode</strong>
          <em> AI</em>
        </div>
        <div className="logo-accent-wrapper">
          <svg
            className="logo-accent-svg"
            viewBox="0 0 100 14"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="navAccentGrad"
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
              stroke="url(#navAccentGrad)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <svg
            className="logo-accent-dot"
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
        <div className="logo-tagline">Equity Intelligence Platform</div>
      </a>
      <a
        href="https://app.investkode.ai/"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-cta"
      >
        Signup / Login
      </a>
    </nav>
  );
}
