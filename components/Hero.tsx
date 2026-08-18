import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-badge">
        Next-Gen Equity Intelligence &mdash; Now Live
      </div>
      <h1>
        Dalal Street&apos;s Edge,
        <br />
        Built for <em>Every Indian Investor</em>
      </h1>
      <p className="hero-sub">
        InvestKode AI is democratizing institutional-grade equity research &mdash;
        the kind that FIIs and top Mutual Funds pay crores for &mdash; and
        putting it directly in the hands of Indian retail investors.
      </p>
      <div className="hero-actions">
        <a href="#roles" className="btn-primary">
          See Open Roles
        </a>
        <a href="#mission" className="btn-ghost">
          Our Mission
        </a>
      </div>
    </section>
  );
}
