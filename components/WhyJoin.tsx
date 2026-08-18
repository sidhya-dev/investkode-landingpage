import React from "react";

export default function WhyJoin() {
  return (
    <section id="why">
      <div className="container">
        <div className="section-label">Why Join Now</div>
        <h2 className="section-title">Build something that matters.</h2>
        <p className="section-sub">
          Early team members get to do the most meaningful work of their careers
          &mdash; at the intersection of finance, AI, and access.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80&auto=format&fit=crop"
          alt="Team building the future"
          className="w-full h-[380px] sm:h-[450px] md:h-[500px] object-cover rounded-2xl border border-[var(--border)] block mb-16 shadow-sm"
        />
        <div className="cards">
          <div className="card">
            <h3>Zero-to-One Opportunity</h3>
            <p>
              We&apos;re pre-launch and pre-hype. Every decision you make will
              shape what InvestKode AI becomes. No inherited tech debt, no legacy
              processes.
            </p>
          </div>
          <div className="card">
            <h3>Hard Problems, Real Impact</h3>
            <p>
              From NLP on DRHP filings and concall transcripts to automated DCF
              modeling across listed companies &mdash; the technical challenges
              here are genuinely difficult and genuinely important.
            </p>
          </div>
          <div className="card">
            <h3>Finance Meets AI</h3>
            <p>
              Work at the frontier of two rapidly evolving fields. If you&apos;ve
              ever wanted to apply AI to real-world financial markets, this is
              that role.
            </p>
          </div>
          <div className="card">
            <h3>Mission-Driven</h3>
            <p>
              Financial information asymmetry is a real problem with real
              consequences. We&apos;re fixing it &mdash; and you&apos;ll be able
              to point to your work as the reason.
            </p>
          </div>
          <div className="card">
            <h3>Ownership &amp; Upside</h3>
            <p>
              Meaningful equity. Early-stage compensation designed to reward the
              risk of joining before product-market fit.
            </p>
          </div>
          <div className="card">
            <h3>Exceptional Peers</h3>
            <p>
              We&apos;re assembling a small, high-conviction team. Every person
              we hire raises the bar. You&apos;ll learn a lot and be surrounded
              by people who take their craft seriously.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
